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

const squash = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, "");

/** True if the user's own text names this model (by id or display name). Deliberately strict. */
export function textMentionsModel(text: string, modelId: string): boolean {
  const m = findModel(modelId);
  if (!m) return false;
  const haystack = squash(text);
  const variants = [m.id, m.name, m.name.replace(/\(.*?\)/g, "")].map(squash).filter(Boolean);
  return variants.some((v) => haystack.includes(v));
}

/**
 * Validate raw LLM output against the schema. Unknown model ids are replaced by a default
 * and flagged as inferred, so the user is asked to confirm them in the review step.
 * If the original user text is given, a model the user never named is also flagged as inferred
 * in code, so this does not depend on the LLM remembering to list it.
 */
export function normalizeIntake(raw: unknown, sourceText?: string): IntakeResult {
  const parsed = IntakeSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, message: "The AI returned data we could not validate, so please fill in the form manually." };
  }
  const lines = parsed.data.lines.map((l) => {
    const known = findModel(l.modelId);
    const modelId = known ? l.modelId : DEFAULT_MODEL_ID;
    const unstated = sourceText !== undefined && !textMentionsModel(sourceText, modelId);
    if (known && !unstated) return l;
    return { ...l, modelId, inferred: Array.from(new Set([...l.inferred, "modelId"])) };
  });
  return { ok: true, lines };
}

export const KNOWN_MODEL_IDS = MODELS.map((m) => m.id);
