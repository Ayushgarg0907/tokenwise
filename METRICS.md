# Metrics

This product is a free tool whose job is to produce honest reports and a small number of qualified leads. Daily active users is the wrong measure. People should use it once, get an answer and leave. Counting repeat visits would reward the wrong thing.

## North star

**Qualified leads per 100 reports.** A qualified lead is an email left on a report that shows more than $1,000 a month in savings. It measures whether the tool finds real savings and whether people trust it enough to leave an email.

## Supporting metrics

1. **Report completion rate**: visitors who see a results page, divided by visitors who open the home page. Low means the form is too hard.
2. **Intake success rate**: plain-English requests that return a usable form, divided by all requests. Falling back to the manual form is a failure to track.
3. **Inferred-field edit rate**: how often people change a field marked "inferred". High means the guesses are poor.
4. **Email capture rate**: leads divided by reports.
5. **Share rate**: report links opened by someone other than the creator. This is the free growth loop.
6. **"Already efficient" share**: reports under $50 a month in savings. If it is very high, the tool is not finding useful savings, or the audience is wrong.
7. **LLM cost per report** against the daily cap.

## What is measured today

Only the `leads` table is recorded (email, optional company, role, spend band, report id, and monthly savings). That already gives metrics 4 and the north star. The others need counters that do not exist yet. Adding them is the next step, and they must not store personal data.

## Guardrails

- Never optimise capture at the cost of honesty. The under-$50 verdict stays honest even though it produces no lead.
- If cost per report rises, the daily cap protects the budget before any metric does.

## Review rhythm

Weekly, read the north star and the "already efficient" share together. A rising north star with a falling "already efficient" share would suggest the estimates are drifting upward, which is a reason to re-check `PRICING_SOURCES.md`.
