# Unit economics

Short version: a report costs almost nothing to produce, so the question is not "can we afford a user" but "how many reports does it take to produce one qualified lead". The cost side below is calculated from real prices in `src/lib/pricing.ts`. The funnel side is **assumptions, not measurements**, because the product has no real traffic yet. They are marked so they can be replaced with real numbers from `METRICS.md`.

## 1. Cost of one report

The cost engine is plain code, so building a report from the form costs nothing in API fees. The only variable cost is the optional plain-English intake, one LLM call.

Token estimate per intake call (estimated from the prompt size, not measured): about 1,000 input tokens (system prompt plus up to 1,500 characters of user text) and about 250 output tokens for a typical one-workload description. Worst case, the code allows 1,200 input and 1,200 output tokens.

| Model used for intake | Price per 1M tokens (in / out) | Typical call | Worst case |
|---|---|---|---|
| Gemini 3.5 Flash-Lite (paid rate) | $0.30 / $2.50 | $0.0009 | $0.0034 |
| Claude Haiku 5.5 | $0.10 / $0.50 | $0.0002 | $0.0007 |
| Gemini free tier (what runs today) | free, rate limited | $0 | $0 |

The app currently runs on the Gemini free tier, so the real cost today is $0. The paid rows show what it would cost if the free tier were removed or outgrown.

**Spend control.** Each intake call reserves $0.01 against `DAILY_LLM_CAP_USD` (default $2), so at most 200 calls a day are allowed. The reservation is about 3x the worst-case call cost, so the cap is conservative.

## 2. Fixed costs

| Item | Plan | Cost |
|---|---|---|
| Hosting (Vercel) | Hobby | $0. Vercel's Hobby plan is meant for personal, non-commercial use, so a commercial launch needs the paid plan. Check their current terms. |
| Database (Supabase) | Free | $0 |
| Email (Resend) | Free | $0, but without a verified domain it only delivers to the account owner (see README, Known limitations). A domain is roughly $10 a year. |
| Domain | none yet | $0 today |

## 3. Cost per lead

If every report used intake at the typical paid cost, 1,000 reports cost about $0.93 on Gemini paid rates, or about $0.22 on Haiku. A lead (an email) costs the same as a report plus one email, which is inside the free email allowance. In practice the cost per lead is dominated by getting people to the site (see `GTM.md`), not by the LLM.

## 4. Funnel and value (assumptions, replace with real data)

Hypothetical month with 1,000 visitors:

| Step | Rate (assumed) | Count |
|---|---|---|
| Visitors who create a report | 40% | 400 |
| Reports where the email is left | 15% | 60 leads |
| Leads with savings above $1,000 a month (Meterline-qualified) | 10% | 6 |

Cost to produce those 400 reports with intake on paid rates: about $0.37 (400 x $0.00093). So six qualified leads cost well under a dollar in API fees. What a qualified lead is worth depends on Meterline's pricing and close rate, which this project does not define, so no revenue figure is claimed here. The API cost is small enough that the real risk is getting traffic, not paying for it.

## 5. What would change these numbers

- **Free tier ends or throttles.** Intake falls back to the manual form (already built), or switches to a paid model, adding the costs above.
- **Abuse.** The per-IP rate limit and the daily cap bound the loss. The limits are in memory per server instance, so a determined attacker could exceed them across instances. The cap is the last line, plus a spend limit set in the provider console.
- **Price changes.** Public list prices change. See `PRICING_SOURCES.md`.
