# Go-to-market

**Status: a plan and a set of hypotheses. No channel below has been tested yet.** Nothing here claims traction.

## Who it is for

Engineers, tech leads and founders at companies that pay for LLM APIs, roughly $500 to $20,000 a month. Below that the savings are too small to matter. Far above it, a team usually has its own tooling.

One finding from `CUSTOMER_CONVERSATIONS.md`, treated as a hypothesis: the person who picks the model is not always the person who sees the bill (in at least one conversation the employer pays). So the report is built to be forwarded. The share link, with no email or company in it, makes that easy.

Not the target: people on chat subscriptions (Claude Pro, ChatGPT Plus). The tool says so on the home page.

## Positioning

"How much of your LLM bill can you cut?" The promise is a number in two minutes with no login, and an honest "you are already fine" when that is true. That honesty is the difference from a sales calculator.

## First 100 reports (budget: zero)

| Channel | Why it might work | What I would post | Signal to watch |
|---|---|---|---|
| Show HN / developer forums | Developers share tools that give a real number | Short post with one real example report link | Reports created, not upvotes |
| Reddit (developer and LLM communities, following each community's self-promotion rules) | People there already compare model prices | Answer real "which model is cheaper for X" questions and link a report only where it helps | Share-link opens |
| LinkedIn / X | Engineering leads and founders discuss API bills | A before and after example (numbers from a real report, workload made generic) | Email capture rate |
| Direct messages to people I know who pay for APIs | Highest trust, fastest feedback | Ask them to run their own workload and tell me what is wrong | Quotes for `CUSTOMER_CONVERSATIONS.md` |
| Search pages ("GPT vs Claude cost for support bots") | Intent is high | Later: a few static pages that end in the tool | Organic visits |

## The loop built into the product

Every report has a public URL with a social preview image that shows the savings number. Someone who sees the preview in a chat or post gets a reason to open it and run their own. This is the only growth mechanic that costs nothing to maintain. The honest path matters here: a report that says "already efficient" is still worth sharing, and it builds trust.

## What I will not do

- No fake reviews. The social proof on the page is labelled as mock (`LANDING_COPY.md`).
- No paid ads until a real conversion rate exists (`METRICS.md`).
- No scraping or cold email to people who have not asked for anything.

## First measurable goals (hypotheses, not promises)

1. 50 reports from people I do not know personally.
2. 5 of them leave an email.
3. 3 real conversations with people who pay for APIs, to replace paraphrased quotes with exact ones.

## Risks

- **Prices go stale.** Wrong prices destroy trust fast. Re-check on a schedule and show check dates (`PRICING_SOURCES.md`).
- **Recommendation quality.** The tool cannot test a model on your data. Every recommendation says "test on your own evals first".
- **Email deliverability.** Without a verified domain, confirmation emails reach only the account owner. Verifying a domain is the first spend if traffic appears.
