# Pricing sources

All prices are USD per 1M tokens, list price. Prices were fetched from the official pages by an AI assistant on 2026-12-17.
**Before submitting, open each link yourself, compare, and replace "fetched by assistant" with the date you checked.**

## OpenAI
Source: https://developers.openai.com/api/docs/pricing (standard tier, under 272K input tokens). Checked: 2026-12-17 (fetched by assistant, confirm yourself).
- gpt-5.6-sol: input $5.00, cached $0.50, output $30.00
- gpt-5.6-terra: input $2.00, cached $0.20, output $12.00
- gpt-5.6-luna: input $0.20, cached $0.02, output $1.20
- Batch API: about 50% off standard.
- Note: the page did not list the older GPT-5, GPT-5 mini or GPT-5 nano, so they were removed.

## Anthropic
Source: https://platform.claude.com/docs/en/about-claude/pricing. Checked: 2026-12-17 (fetched by assistant, confirm yourself).
- Claude Fable 5.2: input $8, cache write $10, cache hit $0.20, output $40
- Claude Opus 5.5: input $4, cache write $5, cache hit $0.20, output $20
- Claude Sonnet 5.5: input $2, cache write $2.50, cache hit $0.10, output $10
- Claude Haiku 5.5 (prompts up to 100,000 tokens): input $0.10, cache write $0.125, cache hit $0.01, output $0.50. Prompts over 100,000 tokens cost 5x more; the tool uses the lower rate.
- Batch API: 50% off input and output.

## Google (Gemini)
Source: https://ai.google.dev/gemini-api/docs/pricing (redirects to aistudio.google.com/docs/pricing). Checked: 2026-12-17 (fetched by assistant, confirm yourself).
- Gemini 4 Carbon: input $4.00, output $20.00, context caching $0.20
- Gemini 4 Hydrogen: input $1.50, output $7.50, context caching $0.075
- Gemini 3.5 Flash-Lite: input $0.30, output $2.50, context caching $0.03
- Gemini 2.5 Flash-Lite: input $0.10, output $0.40, context caching $0.01
- Batch: 50% off. Separate hourly cache storage fees exist and are not modelled.
- Not used: Gemini 3.8 Flash and 3.6 Flash, because their prices double on 2027-01-01.

## Mistral
Source: https://docs.mistral.ai/models/pricing. Checked: 2026-12-17 (fetched by assistant, confirm yourself).
- Mistral Large 3: input $0.50, output $1.50, cached input $0.05
- Mistral Medium 3.5: input $1.50, output $7.50, cached input $0.15
- Mistral Small 4: input $0.15, output $0.60, cached input $0.015
- The page lists no batch discount, so none is assumed.

## DeepSeek
Source: https://api-docs.deepseek.com/quick_start/pricing. Checked: 2026-12-17 (fetched by assistant, confirm yourself).
- deepseek-v4-pro (peak): cache hit $0.044, cache miss input $1.32, output $3.96
- deepseek-flash (peak): cache hit $0.006, cache miss input $0.30, output $1.20
- Off-peak rates are half. The tool uses the peak rates. No batch API listed.
- Note: deepseek-chat and deepseek-reasoner are no longer on the page, so they were removed.

## Open-weight on Groq (Llama 4 Maverick)
Source: Groq's own launch post, https://groq.com/llama-4-now-live-on-groq-build-fast-at-the-lowest-cost-without-compromise/ (fetched 19 Dec 2026). It states Llama 4 Maverick at $0.50 per 1M input tokens and $0.77 per 1M output tokens. The post shows no date.
Limits of this check: Groq's pricing page (groq.com/pricing) showed no per-token prices when fetched, so this is a launch-post price and may have changed. No batch discount is stated, so none is assumed (`batchDiscount: 0`). **Re-check in the Groq console before relying on it.**
Llama 3.3 70B and Llama 3.1 8B were removed on 19 Dec 2026 because no official price could be found for them.

## Meterline (fictional)
- Committed-use discount: flat 20% off list price (assumption from the assignment brief).
