# Architecture

## System diagram

```mermaid
flowchart LR
  U[Visitor] --> F[Home page: WorkloadForm]
  F -- plain English --> I[/api/intake/]
  I --> RL{Rate limit + length + daily cap}
  RL -- ok --> L[(LLM: Gemini free tier or Claude)]
  L --> V[Zod validation]
  V -- valid --> F
  V -- invalid / timeout / cap hit --> M[Manual form fallback]
  F -- structured lines --> E[Cost engine: pure TS]
  E --> R[/r/id report page/]
  R --> OG[opengraph-image]
  R --> LF[LeadForm]
  LF --> API[/api/lead/]
  API --> DB[(Supabase)]
  API --> EM[Resend email]
```

## Data flow: plain English to report

1. User types a description (max 1500 chars) and clicks "Fill the form for me".
2. `/api/intake` checks the per-IP rate limit, input length, and daily spend reservation, then calls the LLM with a fixed system prompt (`src/lib/intakePrompt.ts`, copied into `PROMPTS.md`).
3. The reply is parsed and validated against `IntakeSchema`. Unknown model ids are replaced with a default and marked "inferred".
4. The form shows the values with "inferred" badges; the user edits them. Nothing is priced yet.
5. "Show my savings" validates the lines, encodes them into the report id, and navigates to `/r/<id>`.
6. The report page decodes the id, runs `analyse()` (deterministic) and renders. The same function powers the Open Graph image.
7. After seeing results, the user can submit an email. `/api/lead` stores it in Supabase and sends the report link by email.

## Why this stack

Next.js (App Router) + TypeScript: server components render the report and its metadata in one place, route handlers keep API keys server-side, and `next/og` gives dynamic share images without extra services. Zod gives one schema for form, intake and share-id validation. No chart library: a small SVG keeps the bundle light for the Lighthouse targets.

## Cost engine and lever order

For each line: downgrade → routing → caching → batch → committed capacity. Each step is priced on the model(s) the line ends up on.

- Downgrade: cheapest model whose tier meets the task+quality requirement (`tiers.ts`).
- Routing: only if no downgrade happened; assumed easy share is 30% (frontier-required) or 50% (good enough) routed to the cheapest model. Skipped for agentic tasks and for "cheapest" quality.
- Caching: 90% hit rate on the repeated prefix, real cache read/write prices per provider, never worse than uncached.
- Batch: multiplicative discount on the share that can wait, only where the provider has a batch API.
- Committed: flat 20% off what remains (Meterline assumption).

## How LLM cost and latency are bounded

- Only one LLM call type exists, on a small model, `max_tokens` 1200, `temperature` 0.
- Input capped at 1500 characters; 5 requests/min per IP.
- Each call reserves $0.01 against `DAILY_LLM_CAP_USD` (default $2, under the $5/day requirement). Once reached, intake returns the manual-form fallback message.
- 12 second timeout via `AbortController`; any failure falls back to the manual form.
- Recommended extra layer: a provider-side spend limit on the API key.

## What I would change for 10,000 reports a day

- Move rate limiting and the spend counter to Redis (Upstash) so limits hold across serverless instances.
- Cache intake results by hashed input text.
- Store reports in the database with short ids instead of long URLs; keep the stateless id as a fallback.
- Queue emails and lead writes; add retries and a dead-letter table.
- Cache generated OG images at the CDN; precompute engine results.
- Add monitoring: intake failure rate, schema-validation failure rate, daily spend.
