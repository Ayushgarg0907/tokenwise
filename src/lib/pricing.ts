export type Provider = "OpenAI" | "Anthropic" | "Google" | "Mistral" | "DeepSeek" | "Groq (Llama)";

export interface Model {
  id: string;
  provider: Provider;
  name: string;
  /** Default capability tier: 3 = frontier, 2 = mid, 1 = small. Per-task overrides live in tiers.ts */
  tier: 1 | 2 | 3;
  /** USD per 1M tokens */
  inPrice: number;
  outPrice: number;
  /** USD per 1M cached-read tokens; null = provider has no prompt caching for this model */
  cacheRead: number | null;
  /** USD per 1M cache-write tokens; null = writes cost the normal input price */
  cacheWrite: number | null;
  /** Fraction off for batch (async, 24h) requests; 0 = no batch API listed */
  batchDiscount: number;
  sourceUrl: string;
}

// Prices checked against the official pages on 2026-12-17 (see PRICING_SOURCES.md).
// Groq: only Llama 4 Maverick is listed. Its price comes from Groq's own launch post (see PRICING_SOURCES.md). Groq's pricing page had no per-token prices when fetched, so re-check it by hand.
const OPENAI = "https://developers.openai.com/api/docs/pricing";
const ANTHROPIC = "https://platform.claude.com/docs/en/about-claude/pricing";
const GOOGLE = "https://ai.google.dev/gemini-api/docs/pricing";
const MISTRAL = "https://docs.mistral.ai/models/pricing";
const DEEPSEEK = "https://api-docs.deepseek.com/quick_start/pricing";
const GROQ = "https://groq.com/llama-4-now-live-on-groq-build-fast-at-the-lowest-cost-without-compromise/";

export const MODELS: Model[] = [
  // OpenAI, standard speed, short context (up to 272K input tokens). Batch: the page shows Astra Batch input at half of Standard; the same 50% is assumed for the other three (check the Batch/Flex tab).
  // The page also lists paid 30-minute and 12-hour cache-write rates; they are not modelled (cacheWrite null).
  { id: "gpt-6.3-astra", provider: "OpenAI", name: "GPT-6.3 Astra", tier: 3, inPrice: 8, outPrice: 40, cacheRead: 0.4, cacheWrite: null, batchDiscount: 0.5, sourceUrl: OPENAI },
  { id: "gpt-6.2-sol", provider: "OpenAI", name: "GPT-6.2 Sol", tier: 2, inPrice: 2, outPrice: 10, cacheRead: 0.1, cacheWrite: null, batchDiscount: 0.5, sourceUrl: OPENAI },
  { id: "gpt-6.1-terra", provider: "OpenAI", name: "GPT-6.1 Terra", tier: 2, inPrice: 1, outPrice: 5, cacheRead: 0.05, cacheWrite: null, batchDiscount: 0.5, sourceUrl: OPENAI },
  { id: "gpt-6-luna", provider: "OpenAI", name: "GPT-6 Luna", tier: 1, inPrice: 0.1, outPrice: 0.5, cacheRead: 0.01, cacheWrite: null, batchDiscount: 0.5, sourceUrl: OPENAI },

  { id: "claude-fable-5-2", provider: "Anthropic", name: "Claude Fable 5.2", tier: 3, inPrice: 8, outPrice: 40, cacheRead: 0.2, cacheWrite: 10, batchDiscount: 0.5, sourceUrl: ANTHROPIC },
  { id: "claude-opus-5-5", provider: "Anthropic", name: "Claude Opus 5.5", tier: 3, inPrice: 4, outPrice: 20, cacheRead: 0.2, cacheWrite: 5, batchDiscount: 0.5, sourceUrl: ANTHROPIC },
  { id: "claude-sonnet-5-5", provider: "Anthropic", name: "Claude Sonnet 5.5", tier: 2, inPrice: 2, outPrice: 10, cacheRead: 0.1, cacheWrite: 2.5, batchDiscount: 0.5, sourceUrl: ANTHROPIC },
  // Haiku 5.5 price below is for prompts up to 100,000 tokens; longer prompts cost 5x more.
  { id: "claude-haiku-5-5", provider: "Anthropic", name: "Claude Haiku 5.5", tier: 1, inPrice: 0.1, outPrice: 0.5, cacheRead: 0.01, cacheWrite: 0.125, batchDiscount: 0.5, sourceUrl: ANTHROPIC },

  { id: "gemini-4-carbon", provider: "Google", name: "Gemini 4 Carbon", tier: 3, inPrice: 4, outPrice: 20, cacheRead: 0.2, cacheWrite: null, batchDiscount: 0.5, sourceUrl: GOOGLE },
  { id: "gemini-4-hydrogen", provider: "Google", name: "Gemini 4 Hydrogen", tier: 2, inPrice: 1.5, outPrice: 7.5, cacheRead: 0.075, cacheWrite: null, batchDiscount: 0.5, sourceUrl: GOOGLE },
  { id: "gemini-3-5-flash-lite", provider: "Google", name: "Gemini 3.5 Flash-Lite", tier: 1, inPrice: 0.3, outPrice: 2.5, cacheRead: 0.03, cacheWrite: null, batchDiscount: 0.5, sourceUrl: GOOGLE },
  { id: "gemini-2-5-flash-lite", provider: "Google", name: "Gemini 2.5 Flash-Lite", tier: 1, inPrice: 0.1, outPrice: 0.4, cacheRead: 0.01, cacheWrite: null, batchDiscount: 0.5, sourceUrl: GOOGLE },

  // The Mistral page lists no batch discount, so none is assumed.
  { id: "mistral-large-3", provider: "Mistral", name: "Mistral Large 3", tier: 2, inPrice: 0.5, outPrice: 1.5, cacheRead: 0.05, cacheWrite: null, batchDiscount: 0, sourceUrl: MISTRAL },
  { id: "mistral-medium-3-5", provider: "Mistral", name: "Mistral Medium 3.5", tier: 2, inPrice: 1.5, outPrice: 7.5, cacheRead: 0.15, cacheWrite: null, batchDiscount: 0, sourceUrl: MISTRAL },
  { id: "mistral-small-4", provider: "Mistral", name: "Mistral Small 4", tier: 1, inPrice: 0.15, outPrice: 0.6, cacheRead: 0.015, cacheWrite: null, batchDiscount: 0, sourceUrl: MISTRAL },

  // DeepSeek prices below are the PEAK rates (off-peak is half). Cache-hit is the read price.
  { id: "deepseek-v4-pro", provider: "DeepSeek", name: "DeepSeek V4 Pro", tier: 3, inPrice: 1.32, outPrice: 3.96, cacheRead: 0.044, cacheWrite: null, batchDiscount: 0, sourceUrl: DEEPSEEK },
  { id: "deepseek-flash", provider: "DeepSeek", name: "DeepSeek V4.1 Flash", tier: 2, inPrice: 0.3, outPrice: 1.2, cacheRead: 0.006, cacheWrite: null, batchDiscount: 0, sourceUrl: DEEPSEEK },

  // Source: Groq launch post ($0.50 in / $0.77 out per 1M tokens). No batch discount is listed there, so none is assumed.
  { id: "llama-4-maverick", provider: "Groq (Llama)", name: "Llama 4 Maverick (Groq)", tier: 2, inPrice: 0.5, outPrice: 0.77, cacheRead: null, cacheWrite: null, batchDiscount: 0, sourceUrl: GROQ },
];

export const DEFAULT_MODEL_ID = "gpt-6.1-terra";

export function findModel(id: string): Model | undefined {
  return MODELS.find((m) => m.id === id);
}

export function getModel(id: string): Model {
  const m = findModel(id);
  if (!m) throw new Error(`Unknown model: ${id}`);
  return m;
}
