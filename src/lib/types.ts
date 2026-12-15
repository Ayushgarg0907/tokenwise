import { z } from "zod";

export const TASKS = ["chat", "classification", "summarisation", "codegen", "rag", "agentic"] as const;
export const QUALITY = ["frontier", "good_enough", "cheapest"] as const;
export type Task = (typeof TASKS)[number];
export type Quality = (typeof QUALITY)[number];

export const TASK_LABELS: Record<Task, string> = {
  chat: "Chat",
  classification: "Classification / extraction",
  summarisation: "Summarisation",
  codegen: "Code generation",
  rag: "RAG / Q&A",
  agentic: "Agentic / multi-step",
};
export const QUALITY_LABELS: Record<Quality, string> = {
  frontier: "Must stay frontier",
  good_enough: "Good enough is fine",
  cheapest: "Cheapest that works",
};

export const LineSchema = z.object({
  label: z.string().max(40).default("Workload"),
  modelId: z.string().min(1).max(60),
  requestsPerMonth: z.number().int().min(0).max(10_000_000_000),
  inputTokens: z.number().min(0).max(2_000_000),
  outputTokens: z.number().min(0).max(200_000),
  task: z.enum(TASKS),
  quality: z.enum(QUALITY),
  prefixShare: z.number().min(0).max(1),
  batchShare: z.number().min(0).max(1),
});
export type Line = z.infer<typeof LineSchema>;

export const WorkloadSchema = z.object({ lines: z.array(LineSchema).min(1).max(8) });

/** Shape the LLM must return. `inferred` lists field names the model guessed. */
export const IntakeLineSchema = LineSchema.extend({
  inferred: z.array(z.string().max(30)).max(12).default([]),
});
export const IntakeSchema = z.object({ lines: z.array(IntakeLineSchema).min(1).max(8) });
export type IntakeLine = z.infer<typeof IntakeLineSchema>;
