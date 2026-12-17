import { describe, expect, it } from "vitest";
import { analyse, analyseLine, costFor, COMMIT_DISCOUNT, LEVER_ORDER } from "../src/lib/engine";
import { getModel } from "../src/lib/pricing";
import { tierFor, minTier } from "../src/lib/tiers";
import type { Line } from "../src/lib/types";

const base: Line = {
  label: "Test",
  modelId: "claude-opus-5-5",
  requestsPerMonth: 100_000,
  inputTokens: 3000,
  outputTokens: 500,
  task: "chat",
  quality: "good_enough",
  prefixShare: 0.8,
  batchShare: 0.3,
};

describe("cost engine", () => {
  it("computes current monthly cost from per-token prices", () => {
    const line: Line = { ...base, modelId: "gpt-5.6-sol", prefixShare: 0, batchShare: 0 };
    // 100k * (3000*5 + 500*30) / 1e6 = 100k * 30000 / 1e6 = 3000
    expect(analyseLine(line).current).toBeCloseTo(3000, 6);
  });

  it("lever savings add up exactly to total savings (nothing counted twice)", () => {
    const r = analyseLine(base);
    const sum = LEVER_ORDER.reduce((s, k) => s + r.levers[k], 0);
    expect(sum).toBeCloseTo(r.current - r.final, 6);
    for (const k of LEVER_ORDER) expect(r.levers[k]).toBeGreaterThanOrEqual(-1e-9);
  });

  it("prices caching on the replacement model, not the one it replaced", () => {
    const r = analyseLine(base);
    expect(r.recommendedModelId).not.toBe(base.modelId); // downgrade happened
    const newModel = getModel(r.recommendedModelId);
    const oldModel = getModel(base.modelId);
    const onNew = costFor(newModel, base, 1, { cache: false, batch: false }) - costFor(newModel, base, 1, { cache: true, batch: false });
    const onOld = costFor(oldModel, base, 1, { cache: false, batch: false }) - costFor(oldModel, base, 1, { cache: true, batch: false });
    expect(r.levers.caching).toBeCloseTo(onNew, 6);
    expect(r.levers.caching).toBeLessThan(onOld); // would have been overstated on the old model
  });

  it("never downgrades below the required quality tier", () => {
    const line: Line = { ...base, quality: "frontier", task: "codegen" };
    const r = analyseLine(line);
    expect(tierFor(r.recommendedModelId, "codegen")).toBeGreaterThanOrEqual(minTier("codegen", "frontier"));
    for (const o of r.options) {
      if (o.modelId !== line.modelId) expect(o.tier).toBeGreaterThanOrEqual(3);
    }
  });

  it("applies batch pricing only to the share that can wait, and not for providers without batch", () => {
    const noBatch = analyseLine({ ...base, batchShare: 0 });
    expect(noBatch.levers.batch).toBe(0);
    const ds: Line = { ...base, modelId: "deepseek-flash", quality: "cheapest", task: "classification", batchShare: 1 };
    const r = analyseLine(ds);
    const rec = getModel(r.recommendedModelId);
    if (rec.batchDiscount === 0) expect(r.levers.batch).toBe(0);
  });

  it("applies the committed discount last, as a flat 20% of what remains", () => {
    const r = analyseLine(base);
    const before = r.final / (1 - COMMIT_DISCOUNT);
    expect(r.levers.committed).toBeCloseTo(before * COMMIT_DISCOUNT, 6);
  });

  it("does not route when the whole line has already been downgraded", () => {
    const r = analyseLine(base);
    expect(r.recommendedModelId).not.toBe(base.modelId);
    expect(r.routedModelId).toBeNull();
    expect(r.levers.routing).toBe(0);
  });

  it("reports an honest low verdict for tiny workloads", () => {
    const tiny = analyse([{ ...base, modelId: "gpt-5.6-luna", requestsPerMonth: 1000, quality: "cheapest" }]);
    expect(tiny.verdict).toBe("low");
    expect(tiny.monthlySavings).toBeLessThan(50);
  });

  it("flags large savings for the Meterline offer", () => {
    const big = analyse([{ ...base, requestsPerMonth: 5_000_000 }]);
    expect(big.verdict).toBe("meterline");
    expect(big.annualSavings).toBeCloseTo(big.monthlySavings * 12, 6);
  });
});
