import { MODELS, getModel, type Model } from "./pricing";
import { minTier, tierFor, TIER_LABELS, type Tier } from "./tiers";
import type { Line } from "./types";

/** Assumptions (documented in ARCHITECTURE.md). */
export const CACHE_HIT_RATE = 0.9; // share of prefix tokens served from cache
export const COMMIT_DISCOUNT = 0.2; // Meterline committed-use discount off list price
/** Share of requests that are "easy" and can be routed to the smallest model. */
export const ROUTE_EASY_SHARE = { frontier: 0.3, good_enough: 0.5, cheapest: 0 } as const;

export const LEVER_ORDER = ["downgrade", "routing", "caching", "batch", "committed"] as const;
export type Lever = (typeof LEVER_ORDER)[number];
export const LEVER_LABELS: Record<Lever, string> = {
  downgrade: "Model downgrade",
  routing: "Routing",
  caching: "Prompt caching",
  batch: "Batch pricing",
  committed: "Committed capacity",
};

interface Opts {
  cache: boolean;
  batch: boolean;
}

/** Monthly cost of sending `share` of the line's traffic to model `m`. Pure + deterministic. */
export function costFor(m: Model, line: Line, share: number, o: Opts): number {
  const req = line.requestsPerMonth * share;
  const prefixTok = line.inputTokens * line.prefixShare;
  const restTok = line.inputTokens - prefixTok;
  let prefixPrice = m.inPrice;
  if (o.cache && m.cacheRead !== null) {
    const miss = m.cacheWrite ?? m.inPrice;
    const blended = CACHE_HIT_RATE * m.cacheRead + (1 - CACHE_HIT_RATE) * miss;
    prefixPrice = Math.min(m.inPrice, blended);
  }
  let total = req * ((restTok * m.inPrice + prefixTok * prefixPrice + line.outputTokens * m.outPrice) / 1e6);
  if (o.batch) total *= 1 - line.batchShare * m.batchDiscount;
  return total;
}

interface Segment {
  model: Model;
  share: number;
}
const segCost = (segs: Segment[], line: Line, o: Opts) =>
  segs.reduce((s, g) => s + costFor(g.model, line, g.share, o), 0);

export interface Option {
  modelId: string;
  name: string;
  tier: Tier;
  monthly: number;
  savingsVsCurrent: number;
  tradeoff: string;
}

export interface LineResult {
  line: Line;
  current: number;
  final: number;
  levers: Record<Lever, number>;
  recommendedModelId: string;
  routedModelId: string | null;
  routeShare: number;
  reason: string;
  options: Option[];
}

const plain: Opts = { cache: false, batch: false };

/** Cheapest model (by plain per-request price for this line) among the given candidates. */
function cheapest(cands: Model[], line: Line): Model {
  return cands.reduce((best, m) => (costFor(m, line, 1, plain) < costFor(best, line, 1, plain) ? m : best));
}

export function analyseLine(line: Line): LineResult {
  const m0 = getModel(line.modelId);
  const need = minTier(line.task, line.quality);

  // 1. Downgrade — cheapest model that still meets the quality tier.
  const qualified = MODELS.filter((m) => tierFor(m.id, line.task) >= need);
  const c0 = costFor(m0, line, 1, plain);
  let m1 = m0;
  if (qualified.length > 0) {
    const best = cheapest(qualified, line);
    if (costFor(best, line, 1, plain) < c0 * 0.999) m1 = best;
  }
  const c1 = costFor(m1, line, 1, plain);

  // 2. Routing — only if we did NOT already move everything (no double counting).
  let segs: Segment[] = [{ model: m1, share: 1 }];
  let routedModelId: string | null = null;
  let routeShare = 0;
  const easy = ROUTE_EASY_SHARE[line.quality];
  if (m1.id === m0.id && easy > 0 && line.task !== "agentic" && line.requestsPerMonth > 0) {
    const small = cheapest(MODELS, line);
    if (small.id !== m1.id && costFor(small, line, 1, plain) < costFor(m1, line, 1, plain)) {
      segs = [
        { model: m1, share: 1 - easy },
        { model: small, share: easy },
      ];
      routedModelId = small.id;
      routeShare = easy;
    }
  }
  const c2 = segCost(segs, line, plain);

  // 3. Caching — priced on the models we are actually left with.
  const c3 = segCost(segs, line, { cache: true, batch: false });
  // 4. Batch — applied to what remains after caching (multiplicative, not additive).
  const c4 = segCost(segs, line, { cache: true, batch: true });
  // 5. Committed capacity — flat discount on whatever is left.
  const c5 = c4 * (1 - COMMIT_DISCOUNT);

  const levers: Record<Lever, number> = {
    downgrade: c0 - c1,
    routing: c1 - c2,
    caching: c2 - c3,
    batch: c3 - c4,
    committed: c4 - c5,
  };

  // Top options: every qualifying model (plus current) priced with cache + batch, no commit discount.
  const pool = new Map<string, Model>();
  for (const m of qualified) pool.set(m.id, m);
  pool.set(m0.id, m0);
  const options: Option[] = [...pool.values()]
    .map((m) => {
      const monthly = costFor(m, line, 1, { cache: true, batch: true });
      const t = tierFor(m.id, line.task);
      const diff = c0 > 0 ? Math.round((1 - monthly / c0) * 100) : 0;
      const tradeoff =
        m.id === m0.id
          ? "Your current model, with caching and batch applied."
          : t >= need
            ? `${TIER_LABELS[t]} tier for this task, ${Math.abs(diff)}% ${diff >= 0 ? "cheaper" : "pricier"}. Test on your own evals first.`
            : "Below your quality requirement.";
      return { modelId: m.id, name: m.name, tier: t, monthly, savingsVsCurrent: c0 - monthly, tradeoff };
    })
    .sort((a, b) => a.monthly - b.monthly)
    .slice(0, 3);

  const reason = buildReason(m0, m1, routedModelId, routeShare, levers, line);

  return {
    line,
    current: c0,
    final: c5,
    levers,
    recommendedModelId: m1.id,
    routedModelId,
    routeShare,
    reason,
    options,
  };
}

function buildReason(m0: Model, m1: Model, routed: string | null, share: number, l: Record<Lever, number>, line: Line): string {
  if (m1.id !== m0.id) return `Move from ${m0.name} to ${m1.name}: it meets your quality requirement for ${line.task} at a lower price.`;
  if (routed) return `Keep ${m0.name} for hard requests and send about ${Math.round(share * 100)}% of easy ones to ${getModel(routed).name}.`;
  if (l.caching > 0 && line.prefixShare > 0) return `Stay on ${m0.name} and cache the repeated prefix to cut input cost.`;
  if (l.batch > 0) return `Stay on ${m0.name} and move the share that can wait to the batch API.`;
  return `${m0.name} is already a sensible choice; only committed capacity adds savings.`;
}

export type Verdict = "meterline" | "normal" | "low";

export interface Report {
  lines: LineResult[];
  current: number;
  optimised: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPct: number;
  levers: Record<Lever, number>;
  verdict: Verdict;
}

export function analyse(lines: Line[]): Report {
  const results = lines.map(analyseLine);
  const levers = { downgrade: 0, routing: 0, caching: 0, batch: 0, committed: 0 } as Record<Lever, number>;
  let current = 0;
  let optimised = 0;
  for (const r of results) {
    current += r.current;
    optimised += r.final;
    for (const k of LEVER_ORDER) levers[k] += r.levers[k];
  }
  const monthlySavings = current - optimised;
  const savingsPct = current > 0 ? monthlySavings / current : 0;
  // Honest verdicts: tiny savings or near-zero headroom are called out, not inflated.
  const verdict: Verdict = monthlySavings >= 1000 ? "meterline" : monthlySavings < 50 ? "low" : "normal";
  return { lines: results, current, optimised, monthlySavings, annualSavings: monthlySavings * 12, savingsPct, levers, verdict };
}
