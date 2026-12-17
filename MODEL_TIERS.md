# Model tiers

> **ACTION REQUIRED BEFORE SUBMITTING:** Each placement below needs a real source (benchmark, leaderboard or provider docs link) that **you** open and confirm. I have listed where to look, not claimed results. Replace each `SOURCE TODO` with the exact page and what it shows. Also re-check that the models still exist and are current.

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

| Model | Tier | Where to find the source |
|---|---|---|
| GPT-5.6 Sol, Claude Fable 5.2, Claude Opus 5.5, Gemini 4 Carbon, DeepSeek V4 Pro | 3 | SOURCE TODO: LMArena leaderboard (lmarena.ai), provider model pages |
| GPT-5.6 Terra, Claude Sonnet 5.5, Gemini 4 Hydrogen, DeepSeek V4.1 Flash, Mistral Large 3, Mistral Medium 3.5, Llama 4 Maverick, Llama 3.3 70B | 2 | SOURCE TODO: LMArena, provider model pages |
| GPT-5.6 Luna, Claude Haiku 5.5, Gemini 3.5 Flash-Lite, Gemini 2.5 Flash-Lite, Mistral Small 4, Llama 3.1 8B | 1 | SOURCE TODO: provider model pages |

## Judgment calls (not directly backed by a benchmark)

- **Sonnet 5.5 is tier 3 for code generation and agentic tasks** (default tier 2). Check Anthropic's model docs and a coding benchmark such as SWE-bench to back this up, or remove the override.
- **Haiku 5.5 is tier 2 for chat, summarisation, RAG, classification.** SOURCE TODO.
- **Mistral Large 3 is tier 2, not 3.** Deliberately conservative: it is not shown as frontier on the leaderboards I know of. Re-check.
- **Llama models and Mistral Small are capped at tier 1 for agentic/code** where noted in `tiers.ts`. Conservative judgment, not a measured result.
- **Tiers are per-task approximations.** Real quality depends on the user's data, which is why the report tells users to test on their own evals.
