import { getModel } from "./pricing";
import type { Quality, Task } from "./types";

export type Tier = 1 | 2 | 3;

/** Minimum tier a model needs for a given task + quality requirement. See MODEL_TIERS.md. */
const MIN_TIER: Record<Task, Record<Quality, Tier>> = {
  chat: { frontier: 3, good_enough: 2, cheapest: 1 },
  classification: { frontier: 3, good_enough: 1, cheapest: 1 },
  summarisation: { frontier: 3, good_enough: 2, cheapest: 1 },
  codegen: { frontier: 3, good_enough: 3, cheapest: 2 },
  rag: { frontier: 3, good_enough: 2, cheapest: 1 },
  agentic: { frontier: 3, good_enough: 3, cheapest: 2 },
};

/** Judgment-based per-task adjustments to a model's default tier. */
const OVERRIDES: Record<string, Partial<Record<Task, Tier>>> = {
  "claude-sonnet-4-5": { codegen: 3, agentic: 3 },
  "claude-haiku-4-5": { chat: 2, summarisation: 2, rag: 2, classification: 2 },
  "deepseek-chat": { codegen: 2, agentic: 2 },
  "llama-3.1-8b": { codegen: 1, agentic: 1 },
  "llama-3.3-70b": { agentic: 1 },
  "llama-4-maverick": { agentic: 1 },
  "mistral-small": { agentic: 1, codegen: 1 },
};

export function tierFor(modelId: string, task: Task): Tier {
  return OVERRIDES[modelId]?.[task] ?? getModel(modelId).tier;
}

export function minTier(task: Task, quality: Quality): Tier {
  return MIN_TIER[task][quality];
}

export const TIER_LABELS: Record<Tier, string> = { 3: "Frontier", 2: "Mid", 1: "Small" };
