# Pricing sources

> **ACTION REQUIRED BEFORE SUBMITTING:** The numbers in `src/lib/pricing.ts` were entered from memory (knowledge cutoff June 2026) and have **not** been verified against the live pages below. Open each URL, compare, fix `pricing.ts`, and replace `NOT CHECKED` with the real date you checked. The assignment spot-checks these.

All prices are USD per 1M tokens, list price.

## OpenAI
- gpt-5: input $1.25 / output $10 — https://openai.com/api/pricing/ — checked NOT CHECKED
- gpt-5-mini: input $0.25 / output $2 — https://openai.com/api/pricing/ — checked NOT CHECKED
- gpt-5-nano: input $0.05 / output $0.40 — https://openai.com/api/pricing/ — checked NOT CHECKED
- Cached input: 10% of input price; Batch: 50% off — https://openai.com/api/pricing/ — checked NOT CHECKED

## Anthropic
- claude-opus-4-5: input $5 / output $25 — https://www.anthropic.com/pricing — checked NOT CHECKED
- claude-sonnet-4-5: input $3 / output $15 — https://www.anthropic.com/pricing — checked NOT CHECKED
- claude-haiku-4-5: input $1 / output $5 — https://www.anthropic.com/pricing — checked NOT CHECKED
- Prompt caching: write 1.25x input, read 0.1x input; Batch: 50% off — https://docs.claude.com/en/docs/build-with-claude/prompt-caching — checked NOT CHECKED

## Google (Gemini)
- gemini-2.5-pro: input $1.25 / output $10 (prompts up to 200k tokens) — https://ai.google.dev/gemini-api/docs/pricing — checked NOT CHECKED
- gemini-2.5-flash: input $0.30 / output $2.50 — https://ai.google.dev/gemini-api/docs/pricing — checked NOT CHECKED
- gemini-2.5-flash-lite: input $0.10 / output $0.40 — https://ai.google.dev/gemini-api/docs/pricing — checked NOT CHECKED
- Context caching read ≈ 10% of input; Batch: 50% off — same URL — checked NOT CHECKED

## Mistral
- mistral-large: input $2 / output $6 — https://mistral.ai/pricing#api-pricing — checked NOT CHECKED (verify the current Large model and price)
- mistral-medium: input $0.40 / output $2 — same URL — checked NOT CHECKED
- mistral-small: input $0.10 / output $0.30 — same URL — checked NOT CHECKED
- Batch: 50% off; no prompt caching modelled — checked NOT CHECKED

## DeepSeek
- deepseek-reasoner and deepseek-chat: input (cache miss) $0.28 / output $0.42; cache hit $0.028 — https://api-docs.deepseek.com/quick_start/pricing — checked NOT CHECKED
- No batch API modelled.

## Open-weight on Groq (Llama)
- llama-4-maverick: input $0.20 / output $0.60 — https://groq.com/pricing — checked NOT CHECKED
- llama-3.3-70b: input $0.59 / output $0.79 — https://groq.com/pricing — checked NOT CHECKED
- llama-3.1-8b: input $0.05 / output $0.08 — https://groq.com/pricing — checked NOT CHECKED
- Batch: 50% off modelled; no prompt caching modelled — checked NOT CHECKED

## Meterline (fictional)
- Committed-use discount: flat 20% off list price — assumption stated in the assignment brief.
