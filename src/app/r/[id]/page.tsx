import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import LeverChart from "@/components/LeverChart";
import { analyse, LEVER_LABELS, LEVER_ORDER } from "@/lib/engine";
import { pct, usd } from "@/lib/format";
import { getModel } from "@/lib/pricing";
import { decodeReport } from "@/lib/share";
import { TASK_LABELS } from "@/lib/types";
import { TIER_LABELS } from "@/lib/tiers";

interface Props {
  params: { id: string };
}

export function generateMetadata({ params }: Props): Metadata {
  const lines = decodeReport(params.id);
  if (!lines) return { title: "Report not found" };
  const r = analyse(lines);
  const title =
    r.verdict === "low"
      ? "This LLM setup is already efficient"
      : `Could save ${usd(r.annualSavings)}/year on LLM costs`;
  const description = `Current spend ${usd(r.current)}/mo, optimised ${usd(r.optimised)}/mo. Check your own stack with Tokenwise.`;
  return { title, description, openGraph: { title, description, type: "website" }, twitter: { card: "summary_large_image", title, description } };
}

export default function Report({ params }: Props) {
  const lines = decodeReport(params.id);
  if (!lines) notFound();
  const r = analyse(lines);

  return (
    <>
      <p><Link href="/">← Analyse your own workload</Link></p>
      <h1>Your LLM cost report</h1>

      <div className="big">
        <div className="card"><div className="n" style={{ color: "var(--text)" }}>{usd(r.current)}</div><div className="t">Current monthly spend</div></div>
        <div className="card"><div className="n">{usd(r.optimised)}</div><div className="t">Optimised monthly spend</div></div>
        <div className="card"><div className="n">{usd(r.annualSavings)}</div><div className="t">Potential annual savings ({pct(r.savingsPct)})</div></div>
      </div>

      {r.verdict === "meterline" && (
        <section className="card cta" aria-label="Meterline offer">
          <h2 style={{ marginTop: 0 }}>You could capture much more of this with Meterline</h2>
          <p>
            Savings of {usd(r.monthlySavings)}/month are worth a conversation. Meterline sells committed-use API capacity at a discount and
            routes each request to the cheapest model that can handle it.
          </p>
          <a className="btn" href="mailto:hello@meterline.example?subject=LLM%20cost%20review">Book a call with Meterline</a>
        </section>
      )}
      {r.verdict === "low" && (
        <section className="card" aria-label="Honest verdict">
          <h2 style={{ marginTop: 0 }}>Your setup is already efficient</h2>
          <p>We found under $50/month of realistic savings, so we are not going to invent any. Prices change often, so you can get a note when they drop for your stack.</p>
        </section>
      )}

      <h2>Where the savings come from</h2>
      <div className="card"><LeverChart levers={r.levers} /></div>
      <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
        Levers are applied in this order so nothing is counted twice: {LEVER_ORDER.map((k) => LEVER_LABELS[k]).join(" → ")}. Caching and batch
        are priced on the model you would end up on, not the one you replaced.
      </p>
             <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
        Routing means using a cheaper model for simple requests and keeping the expensive one for hard ones.
      </p>
      <h2>Line by line</h2>
      {r.lines.map((l, i) => (
        <section className="card" key={i} aria-label={l.line.label}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <strong>{l.line.label}</strong>
            <span>{TASK_LABELS[l.line.task]} · {l.line.requestsPerMonth.toLocaleString("en-US")} requests/mo</span>
          </div>
          <p>
            {getModel(l.line.modelId).name}: {usd(l.current)}/mo → <strong>{usd(l.final)}/mo</strong> (save {usd(l.current - l.final)}).
            {" "}{l.reason}
          </p>
                    {l.line.task === "codegen" && l.recommendedModelId !== l.line.modelId && (
            <p className="msg" role="note">
              Code generation often loses accuracy on cheaper models. Run your own tests before switching.
            </p>
          )}
		  <table>
            <caption className="t" style={{ textAlign: "left", color: "var(--muted)", padding: "4px 0" }}>Top options (with caching and batch, before committed discount)</caption>
            <thead><tr><th>Model</th><th>Tier</th><th>Monthly</th><th>Trade-off</th></tr></thead>
            <tbody>
              {l.options.map((o) => (
                <tr key={o.modelId}>
                  <td>{o.name}</td>
                  <td>{TIER_LABELS[o.tier]}</td>
                  <td>{usd(o.monthly)}</td>
                  <td>{o.tradeoff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}

      <LeadForm reportId={params.id} mode={r.verdict === "low" ? "alerts" : "report"} />
      <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
        Estimates use public list prices, assume {pct(0.9)} of cacheable tokens hit the cache, and a flat 20% committed-capacity discount. Test any
        recommended model on your own data before switching.
      </p>
    </>
  );
}
