# Tokenwise: LLM Cost Optimizer

Tokenwise is a free web app for engineers and founders who pay for LLM APIs. Describe your workload in plain English or fill in a form, and get an instant cost breakdown, cheaper model options, the pricing levers you are missing (caching, batch, routing) and your potential monthly and annual savings. Every report gets a shareable public URL with a social preview image.

**Live demo:** https://tokenwise-drab.vercel.app  
**Demo video:** https://youtu.be/nfjjs25GPac

## Screenshots

| Plain-English intake (guessed fields are marked "inferred") | Results page |
|---|---|
| ![Intake](docs/screenshots/intake.png) | ![Report](docs/screenshots/report.png) |

| Share image (Open Graph) | Lighthouse (mobile) |
|---|---|
| ![Share image](docs/screenshots/share-image.png) | ![Lighthouse home](docs/screenshots/lighthouse-home.png) |

CI is green on every push: ![CI](docs/screenshots/ci-green.png)

### Lighthouse, mobile (run on the live site, 18 Dec 2026)

| Page | Performance | Accessibility | Best Practices |
|---|---|---|---|
| Home | 100 | 100 | 96 |
| Report | 100 | 96 | 96 |

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in what you have; the app works with none of it
npm run dev                  # http://localhost:3000
npm test                     # 17 tests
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

## Known limitations

- **Confirmation email only reaches the account owner.** Resend's free tier without a verified domain delivers only to the address that owns the Resend account. Other leads are still saved in the database and the form still confirms. Verifying a domain removes this limit; only `RESEND_FROM` changes.
- **Rate limit and daily spend cap are per server instance** (in memory), see Decisions.
- **Prices are list prices** checked against public pricing pages on the dates in `PRICING_SOURCES.md`. The only Groq row (Llama 4 Maverick) uses the price from Groq's launch post, because its pricing page showed no prices; re-check it in the Groq console.
- **OpenAI batch discount is partly assumed.** The 50% batch rate is confirmed on the official page only for GPT-6.3 Astra. For GPT-6.2 Sol, GPT-6.1 Terra and GPT-6 Luna it is assumed to be the same; check it before relying on the batch lever for those models.
- **Chat subscriptions** (Claude Pro, ChatGPT Plus) are out of scope: the tool compares API pricing.

## Decisions

1. **Report id is the workload itself, not a DB row.** The public URL encodes the (compact) inputs, so shared links work even if the database is down and email/company can never leak into the public version. Trade-off: long URLs and no edit history.
2. **LLM only for intake; the cost engine is pure code.** Money math must be reproducible and testable. The LLM output is validated with Zod; invalid output falls back to the manual form.
3. **In-memory rate limit and spend cap.** Simple and dependency-free, but per server instance. Each intake call reserves $0.01 against a daily cap, so worst case is bounded by the cap on one instance. Production would use Redis/Upstash (see ARCHITECTURE.md).
4. **Sequential lever order** (downgrade → routing → caching → batch → committed) with each lever priced on the model you end up on, so savings sum exactly with no double counting.
5. **Honest verdicts.** Under $50/month is reported as "already efficient" with a price-drop signup; over $1,000/month surfaces Meterline.

## Docs

See `ARCHITECTURE.md`, `PRICING_SOURCES.md`, `MODEL_TIERS.md`, `PROMPTS.md`, `TESTS.md`.

