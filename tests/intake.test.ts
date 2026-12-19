import { describe, expect, it } from "vitest";
import { extractJson, normalizeIntake } from "../src/lib/intake";
import { decodeReport, encodeReport } from "../src/lib/share";
import { rateLimit, reserveSpend } from "../src/lib/ratelimit";
import type { Line } from "../src/lib/types";

const goodLine = {
  label: "Support bot",
  modelId: "gpt-5.6-sol",
  requestsPerMonth: 40000,
  inputTokens: 2000,
  outputTokens: 300,
  task: "chat",
  quality: "good_enough",
  prefixShare: 0.6,
  batchShare: 0,
  inferred: ["inputTokens"],
};

describe("LLM output validation", () => {
  it("accepts valid intake JSON and keeps the inferred markers", () => {
    const r = normalizeIntake({ lines: [goodLine] });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.lines[0].inferred).toEqual(["inputTokens"]);
  });

  it("rejects invalid data so the UI falls back to the manual form", () => {
    expect(normalizeIntake({ lines: [{ ...goodLine, requestsPerMonth: -5 }] }).ok).toBe(false);
    expect(normalizeIntake({ lines: [{ ...goodLine, task: "poetry" }] }).ok).toBe(false);
    expect(normalizeIntake({ lines: [{ ...goodLine, prefixShare: 3 }] }).ok).toBe(false);
    expect(normalizeIntake({ lines: [] }).ok).toBe(false);
    expect(normalizeIntake("nonsense").ok).toBe(false);
  });

  it("replaces unknown model ids with a default and marks them inferred", () => {
    const r = normalizeIntake({ lines: [{ ...goodLine, modelId: "gpt-4-turbo", inferred: [] }] });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.lines[0].modelId).toBe("gpt-5.6-terra");
      expect(r.lines[0].inferred).toContain("modelId");
    }
  });

  it("marks the model as inferred in code when the user never named it", () => {
    const line = { ...goodLine, modelId: "gpt-5.6-terra", inferred: [] };
    const guessed = normalizeIntake({ lines: [line] }, "support bot on GPT-4, 20k chats a month");
    expect(guessed.ok && guessed.lines[0].inferred).toContain("modelId");
    const stated = normalizeIntake({ lines: [line] }, "support bot on GPT-5.6 Terra, 20k chats a month");
    expect(stated.ok && stated.lines[0].inferred).not.toContain("modelId");
  });

  it("extracts JSON even when the model wraps it in prose or code fences", () => {
    const wrapped = "Sure!\n```json\n" + JSON.stringify({ lines: [goodLine] }) + "\n```";
    expect(normalizeIntake(extractJson(wrapped)).ok).toBe(true);
    expect(() => extractJson("no json here")).toThrow();
  });
});

describe("share ids and abuse protection", () => {
  const line: Line = { label: "A", modelId: "gpt-5.6-sol", requestsPerMonth: 10, inputTokens: 100, outputTokens: 10, task: "chat", quality: "good_enough", prefixShare: 0.5, batchShare: 0 };

  it("round-trips a report id and rejects garbage or unknown models", () => {
    expect(decodeReport(encodeReport([line]))).toEqual([line]);
    expect(decodeReport("not-a-real-id")).toBeNull();
    expect(decodeReport(encodeReport([{ ...line, modelId: "no-such-model" }]))).toBeNull();
  });

  it("rate limits per key within the window", () => {
    const t = 1_000_000;
    expect(rateLimit("k1", 2, 1000, t)).toBe(true);
    expect(rateLimit("k1", 2, 1000, t + 1)).toBe(true);
    expect(rateLimit("k1", 2, 1000, t + 2)).toBe(false);
    expect(rateLimit("k1", 2, 1000, t + 2000)).toBe(true);
  });

  it("stops spending once the daily cap is reached", () => {
    const day = new Date("2030-01-01T10:00:00Z");
    expect(reserveSpend(0.01, 0.02, day)).toBe(true);
    expect(reserveSpend(0.01, 0.02, day)).toBe(true);
    expect(reserveSpend(0.01, 0.02, day)).toBe(false);
    expect(reserveSpend(0.01, 0.02, new Date("2030-01-02T00:00:01Z"))).toBe(true); // new day resets
  });
});
