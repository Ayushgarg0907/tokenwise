# Tokenwise: LLM Cost Optimizer

Tokenwise is a free web app for engineers and founders who pay for LLM APIs. Describe your workload in plain English or fill in a form, and get an instant cost breakdown, cheaper model options, the pricing levers you are missing (caching, batch, routing) and your potential monthly and annual savings. Every report gets a shareable public URL with a social preview image.

**Live demo:** _add your deployed URL here_  
**Demo video:** _add link here_

## Screenshots

_Add 3+ screenshots here (home form, results page, shared link preview)._

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in what you have; the app works with none of it
npm run dev                  # http://localhost:3000
npm test                     # 16 tests
npm run lint && npm run typecheck
```

Without any keys the app still works: the manual form and the cost engine need no external service. The AI intake falls back to the manual form, and saving a lead returns a "not configured" message.

### Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for share links and Open Graph tags |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Server-only free-tier key for the plain-English intake (used first if set) |
| `ANTHROPIC_API_KEY` | Optional paid alternative for the intake |
| `INTAKE_MODEL` | Intake model (default `claude-haiku-4-5`) |
| `DAILY_LLM_CAP_USD` | Hard daily cap enforced in code (default 2) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` | Lead storage (run `supabase/schema.sql` once) |
| `RESEND_API_KEY`, `RESEND_FROM` | Transactional email with the report link |

### Deploy (Vercel)

1. Push this repo to GitHub and import it in Vercel.
2. Add the environment variables above in Project Settings.
3. In the Supabase SQL editor, run `supabase/schema.sql`.
4. Set a spend limit on your Anthropic key in the Anthropic console as a second safety net.

## Decisions

1. **Report id is the workload itself, not a DB row.** The public URL encodes the (compact) inputs, so shared links work even if the database is down and email/company can never leak into the public version. Trade-off: long URLs and no edit history.
2. **LLM only for intake; the cost engine is pure code.** Money math must be reproducible and testable. The LLM output is validated with Zod; invalid output falls back to the manual form.
3. **In-memory rate limit and spend cap.** Simple and dependency-free, but per server instance. Each intake call reserves $0.01 against a daily cap, so worst case is bounded by the cap on one instance. Production would use Redis/Upstash (see ARCHITECTURE.md).
4. **Sequential lever order** (downgrade → routing → caching → batch → committed) with each lever priced on the model you end up on, so savings sum exactly with no double counting.
5. **Honest verdicts.** Under $50/month is reported as "already efficient" with a price-drop signup; over $1,000/month surfaces Meterline.

## Docs

See `ARCHITECTURE.md`, `PRICING_SOURCES.md`, `MODEL_TIERS.md`, `PROMPTS.md`, `TESTS.md`.
