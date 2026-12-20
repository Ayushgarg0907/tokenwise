# Model tiers

> **How to read this:** the tiers are a judgment, not a measurement. No benchmark was run for this project. Each model is placed by its position in its own provider's lineup and price ladder (prices and links are in `PRICING_SOURCES.md`), and the per-task rules below are deliberately cautious. The report tells users to test any recommended model on their own data before switching.

Tiers: **3 = frontier, 2 = mid, 1 = small.** Default tier per model is in `src/lib/pricing.ts`; per-task adjustments are in `src/lib/tiers.ts`.

## Minimum tier required, by task and quality

| Task | Must stay frontier | Good enough | Cheapest that works |
|---|---|---|---|
| Chat | 3 | 2 | 1 |
| Classification / extraction | 3 | 1 | 1 |
| Summarisation | 3 | 2 | 1 |
| Code generation | 3 | 3 | 2 |
| RAG / Q&A | 3 | 2 | 1 |
| Agentic / multi-step | 3 | 3 | 2 |

Rationale: classification and extraction are well solved by small models, while code generation and multi-step agents degrade fastest on smaller models, so the bar is higher.

## Default placements

| Model | Tier | Basis and source |
|---|---|---|
| GPT-6.3 Astra, Claude Fable 5.2, Claude Opus 5.5, Gemini 4 Carbon, DeepSeek V4 Pro | 3 | Largest or most expensive model of its provider's lineup. Sources: [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [Google](https://ai.google.dev/gemini-api/docs/pricing), [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) |
| GPT-6.2 Sol, GPT-6.1 Terra, Claude Sonnet 5.5, Gemini 4 Hydrogen, DeepSeek V4.1 Flash, Mistral Large 3, Mistral Medium 3.5, Llama 4 Maverick | 2 | Middle of its provider's lineup or price ladder. Sources: the same pricing pages, plus [Mistral](https://docs.mistral.ai/models/pricing) and [Groq](https://groq.com/llama-4-now-live-on-groq-build-fast-at-the-lowest-cost-without-compromise/) |
| GPT-6 Luna, Claude Haiku 5.5, Gemini 3.5 Flash-Lite, Gemini 2.5 Flash-Lite, Mistral Small 4 | 1 | Smallest or cheapest of its provider's lineup. Sources: [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [Google](https://ai.google.dev/gemini-api/docs/pricing), [Mistral](https://docs.mistral.ai/models/pricing) |

## Judgment calls (not directly backed by a benchmark)

- **Sonnet 5.5 is tier 3 for code generation and agentic tasks** (default tier 2). No coding benchmark was run. It is a cautious call because code generation and agents lose quality fastest on smaller models. If you disagree, remove the override in `tiers.ts`.
- **Haiku 5.5 is tier 2 for chat, summarisation, RAG, classification.** A judgment call: it is the smallest Claude model but, in my view, strong enough for these simpler tasks. Not benchmarked.
- **Mistral Large 3 is tier 2, not 3.** Deliberately conservative: it is priced well below the other frontier models in the table. Not benchmarked.
- **Llama 4 Maverick and Mistral Small are capped at tier 1 for agentic/code** where noted in `tiers.ts`. Conservative judgment, not a measured result.
- **Tiers are per-task approximations.** Real quality depends on the user's data, which is why the report tells users to test on their own evals.
