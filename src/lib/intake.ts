import { DEFAULT_MODEL_ID, MODELS, findModel } from "./pricing";
import { IntakeSchema, type IntakeLine } from "./types";

export const MAX_INTAKE_CHARS = 1500;

export type IntakeResult = { ok: true; lines: IntakeLine[] } | { ok: false; message: string };

/** Pull the first JSON object out of an LLM reply (it may wrap it in prose or code fences). */
export function extractJson(text: string): unknown {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) throw new Error("no JSON object in reply");
  return JSON.parse(text.slice(start, end + 1));
}

/**
 * Validate raw LLM output against the schema. Unknown model ids are replaced by a default
 * and flagged as inferred, so the user is asked to confirm them in the review step.
 */
export function normalizeIntake(raw: unknown): IntakeResult {
  const parsed = IntakeSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, message: "The AI returned data we could not validate, so please fill in the form manually." };
  }
  const lines = parsed.data.lines.map((l) => {
    if (findModel(l.modelId)) return l;
    return { ...l, modelId: DEFAULT_MODEL_ID, inferred: Array.from(new Set([...l.inferred, "modelId"])) };
  });
  return { ok: true, lines };
}

export const KNOWN_MODEL_IDS = MODELS.map((m) => m.id);
