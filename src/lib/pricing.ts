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
  /** Fraction off for batch (async, 24h) requests; 0 = no batch API */
  batchDiscount: number;
  sourceUrl: string;
}

// IMPORTANT: prices below were entered from the assistant's memory (cutoff Jun 2026).
// They MUST be re-verified against each sourceUrl before submission. See PRICING_SOURCES.md.
export const MODELS: Model[] = [
  { id: "gpt-5", provider: "OpenAI", name: "GPT-5", tier: 3, inPrice: 1.25, outPrice: 10, cacheRead: 0.125, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://openai.com/api/pricing/" },
  { id: "gpt-5-mini", provider: "OpenAI", name: "GPT-5 mini", tier: 2, inPrice: 0.25, outPrice: 2, cacheRead: 0.025, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://openai.com/api/pricing/" },
  { id: "gpt-5-nano", provider: "OpenAI", name: "GPT-5 nano", tier: 1, inPrice: 0.05, outPrice: 0.4, cacheRead: 0.005, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://openai.com/api/pricing/" },

  { id: "claude-opus-4-5", provider: "Anthropic", name: "Claude Opus 4.5", tier: 3, inPrice: 5, outPrice: 25, cacheRead: 0.5, cacheWrite: 6.25, batchDiscount: 0.5, sourceUrl: "https://www.anthropic.com/pricing" },
  { id: "claude-sonnet-4-5", provider: "Anthropic", name: "Claude Sonnet 4.5", tier: 2, inPrice: 3, outPrice: 15, cacheRead: 0.3, cacheWrite: 3.75, batchDiscount: 0.5, sourceUrl: "https://www.anthropic.com/pricing" },
  { id: "claude-haiku-4-5", provider: "Anthropic", name: "Claude Haiku 4.5", tier: 1, inPrice: 1, outPrice: 5, cacheRead: 0.1, cacheWrite: 1.25, batchDiscount: 0.5, sourceUrl: "https://www.anthropic.com/pricing" },

  { id: "gemini-2.5-pro", provider: "Google", name: "Gemini 2.5 Pro", tier: 3, inPrice: 1.25, outPrice: 10, cacheRead: 0.125, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing" },
  { id: "gemini-2.5-flash", provider: "Google", name: "Gemini 2.5 Flash", tier: 2, inPrice: 0.3, outPrice: 2.5, cacheRead: 0.03, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing" },
  { id: "gemini-2.5-flash-lite", provider: "Google", name: "Gemini 2.5 Flash-Lite", tier: 1, inPrice: 0.1, outPrice: 0.4, cacheRead: 0.01, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing" },

  { id: "mistral-large", provider: "Mistral", name: "Mistral Large", tier: 2, inPrice: 2, outPrice: 6, cacheRead: null, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://mistral.ai/pricing#api-pricing" },
  { id: "mistral-medium", provider: "Mistral", name: "Mistral Medium", tier: 2, inPrice: 0.4, outPrice: 2, cacheRead: null, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://mistral.ai/pricing#api-pricing" },
  { id: "mistral-small", provider: "Mistral", name: "Mistral Small", tier: 1, inPrice: 0.1, outPrice: 0.3, cacheRead: null, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://mistral.ai/pricing#api-pricing" },

  { id: "deepseek-reasoner", provider: "DeepSeek", name: "DeepSeek Reasoner", tier: 3, inPrice: 0.28, outPrice: 0.42, cacheRead: 0.028, cacheWrite: null, batchDiscount: 0, sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing" },
  { id: "deepseek-chat", provider: "DeepSeek", name: "DeepSeek Chat", tier: 2, inPrice: 0.28, outPrice: 0.42, cacheRead: 0.028, cacheWrite: null, batchDiscount: 0, sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing" },

  { id: "llama-4-maverick", provider: "Groq (Llama)", name: "Llama 4 Maverick (Groq)", tier: 2, inPrice: 0.2, outPrice: 0.6, cacheRead: null, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://groq.com/pricing" },
  { id: "llama-3.3-70b", provider: "Groq (Llama)", name: "Llama 3.3 70B (Groq)", tier: 2, inPrice: 0.59, outPrice: 0.79, cacheRead: null, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://groq.com/pricing" },
  { id: "llama-3.1-8b", provider: "Groq (Llama)", name: "Llama 3.1 8B (Groq)", tier: 1, inPrice: 0.05, outPrice: 0.08, cacheRead: null, cacheWrite: null, batchDiscount: 0.5, sourceUrl: "https://groq.com/pricing" },
];

export const DEFAULT_MODEL_ID = "gpt-5";

export function findModel(id: string): Model | undefined {
  return MODELS.find((m) => m.id === id);
}

export function getModel(id: string): Model {
  const m = findModel(id);
  if (!m) throw new Error(`Unknown model: ${id}`);
  return m;
}
