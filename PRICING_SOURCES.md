# Pricing sources

All prices are USD per 1M tokens, list price. Format: model, price, official URL, date checked.

**How these were checked:** each official page was fetched and read by an AI assistant on the date shown. The owner has to open the links and spot-check them. Spot-check done by me on 2026-12-20: OpenAI (found changed, so the models and tests were rewritten), Gemini 4 Carbon ($4 / $20, cache $0.20, matched) and Gemini 4 Hydrogen ($1.50 / $7.50, cache $0.075, matched).

## OpenAI
- gpt-6.3-astra: input $8.00 / output $40.00 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-20
- gpt-6.2-sol: input $2.00 / output $10.00 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-20
- gpt-6.1-terra: input $1.00 / output $5.00 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-20
- gpt-6-luna: input $0.10 / output $0.50 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-20
- Prompt caching (cached input): astra $0.40, sol $0.10, terra $0.05, luna $0.01 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-20
- Batch: the page's Batch/Flex table shows Astra input at $4.00, half of Standard. The 50% discount is assumed for the other three, because I did not read their Batch/Flex rows. — https://developers.openai.com/api/docs/pricing — checked 2026-12-20
- Standard speed, short context (up to 272,000 input tokens). The page also lists paid 30-minute and 12-hour cache-write rates; these are not modelled, so caching savings can be slightly overstated for OpenAI.
- **History:** on 2026-12-17 this file listed gpt-5.6-sol, terra and luna ($5/$30, $2/$12, $0.20/$1.20). On 2026-12-20 my own spot-check of the page showed a different lineup (GPT-6.x), so the OpenAI rows and the tests were rewritten.

## Anthropic
- claude-fable-5-2: input $8 / output $40 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-17
- claude-opus-5-5: input $4 / output $20 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-17
- claude-sonnet-5-5: input $2 / output $10 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-17
- claude-haiku-5-5: input $0.10 / output $0.50 per 1M tokens (prompts up to 100,000 tokens; over that it costs 5x, and the tool uses the lower rate) — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-17
- Prompt caching: write $10 / read $0.20 (Fable), write $5 / read $0.20 (Opus), write $2.50 / read $0.10 (Sonnet), write $0.125 / read $0.01 (Haiku) per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-17
- Batch API: 50% off input and output — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-17

## Google (Gemini)
- gemini-4-carbon: input $4.00 / output $20.00 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-17
- gemini-4-hydrogen: input $1.50 / output $7.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-17
- gemini-3-5-flash-lite: input $0.30 / output $2.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-17
- gemini-2-5-flash-lite: input $0.10 / output $0.40 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-17
- Context caching: Carbon $0.20, Hydrogen $0.075, 3.5 Flash-Lite $0.03, 2.5 Flash-Lite $0.01 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-17
- Batch: 50% off — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-17
- Hourly cache storage fees exist and are not modelled. Gemini 3.8 Flash and 3.6 Flash are not used because their prices double on 2027-01-01.

## Mistral
- mistral-large-3: input $0.50 / output $1.50 per 1M tokens — https://docs.mistral.ai/models/pricing — checked 2026-12-17
- mistral-medium-3-5: input $1.50 / output $7.50 per 1M tokens — https://docs.mistral.ai/models/pricing — checked 2026-12-17
- mistral-small-4: input $0.15 / output $0.60 per 1M tokens — https://docs.mistral.ai/models/pricing — checked 2026-12-17
- Cached input: Large $0.05, Medium $0.15, Small $0.015 per 1M tokens — https://docs.mistral.ai/models/pricing — checked 2026-12-17
- The page lists no batch discount, so none is assumed.

## DeepSeek
- deepseek-v4-pro (peak rate): input $1.32 / output $3.96 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-17
- deepseek-flash (peak rate): input $0.30 / output $1.20 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-17
- Cache hit: V4 Pro $0.044, Flash $0.006 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-17
- Off-peak is half; the tool uses peak. No batch API is listed. deepseek-chat and deepseek-reasoner are no longer on the page and were removed.

## Open-weight on Groq
- llama-4-maverick: input $0.50 / output $0.77 per 1M tokens — https://groq.com/llama-4-now-live-on-groq-build-fast-at-the-lowest-cost-without-compromise/ — checked 2026-12-19
- This is Groq's own launch post. Groq's pricing page (groq.com/pricing) showed no per-token prices when fetched, so the price may have changed. **Re-check in the Groq console.** No batch discount is stated, so none is assumed.
- Llama 3.3 70B and Llama 3.1 8B were removed on 2026-12-19 because no official price could be found. As a result Groq has one model, not a flagship, mid-tier and smallest. I chose an honest smaller list over unsourced prices.

## Meterline (fictional)
- Committed-use discount: flat 20% off list price — assumption from the assignment brief.
