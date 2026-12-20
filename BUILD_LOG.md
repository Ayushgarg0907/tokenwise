## Day 1 — 2026-12-15
**Hours worked:** 1.25
**Shipped today:** Read the brief, generated the initial Next.js + TypeScript project with an AI assistant (cost engine, 
  intake route, results page, tests, CI), ran it locally, upgraded Next.js to a patched version, pushed the first commit with 
  green CI.
**Learned:** npm commands must be run inside the project folder that has package.json. Used git init, add, commit and push 
             for the first time on this project. CI on GitHub Actions runs lint, type-check and tests on every push.
**Stuck on:** Running npm install in the wrong folder.
**Tomorrow:** Verify prices against official pages, get API keys, start customer conversations.

## Day 2 — 2026-12-16
**Hours worked:** 1
**Shipped today:** No code. I messaged friends who use LLMs in their work and talked to them about how they choose models and what the cost feels like.
**Learned:** People pick a model by how hard the task is, and what bothers them most is paying for a big model when a cheaper one might do.
**Stuck on:** Finding people who pay for an LLM API themselves. One friend only uses a consumer chat app, so I left him out of the notes.
**Tomorrow:** Write up the conversations, change the product where they point to a problem, and check prices.

## Day 3 — 2026-12-17
**Hours worked:** 2
**Shipped today:** Wrote three conversations into CUSTOMER_CONVERSATIONS.md. Made three product changes: a quality warning for code generation, a plain-words note on "routing", and an "API pricing only" line on the home page. Replaced outdated model names and prices with ones from the official pages.
**Learned:** Prices and model names change fast. My first price list had models that no longer existed, so every price now has a source and a date.
**Stuck on:** The first model list was out of date and the tests and tiers had to be rewritten around the new models.
**Tomorrow:** Deploy to Vercel, get the AI intake working on a free provider, and test the lead form end to end.

## Day 4 — 2026-12-18
**Hours worked:** 2.5
**Shipped today:** Deployed to Vercel. Switched the AI intake to Gemini's free tier. Fixed lead saving (Supabase permission error). Fixed the share image text. Rotated the keys that appeared in a screenshot. Ran Lighthouse on mobile (home 100 / 100 / 96, report 100 / 96 / 96). Added screenshots to the README and removed a stray file, including from git history.
**Learned:** Log the real upstream error, do not guess. Resend's free tier without a verified domain only emails the account owner.
**Stuck on:** The Anthropic key had no credit, Supabase returned "permission denied for table leads", and the share image crashed on my Windows machine (it works on Vercel).
**Tomorrow:** Add a FAQ to the home page, check the Groq price, and write the remaining documents.

## Day 5 — 2026-12-19
**Hours worked:** 2.5
**Shipped today:** Added a FAQ and clearly labelled mock social proof to the home page. Found that the Groq pricing page had no prices, used Groq's own launch post for Llama 4 Maverick, and removed two Llama models I could not source. Added direct quotes to the customer conversations. Re-read the brief and found that several documents did not follow the required formats, so I rewrote RETRO, GTM, UNIT_ECONOMICS, METRICS and PRICING_SOURCES. Made the server mark a guessed model as "inferred".
**Learned:** Read the exact format of every deliverable before writing it.
**Stuck on:** Groq now has only one model, not flagship, mid-tier and smallest, because I could not source prices for the other two. I chose a smaller honest list over unsourced prices.
**Tomorrow:** Spot-check the prices on the official pages, record the demo video, and finish the last documents.

## Day 6 — 2026-12-20
**Hours worked:** 2
**Shipped today:** Spot-checked prices on the official pages myself and found that OpenAI had changed to GPT-6.x, so the OpenAI prices and tests were rewritten. Google prices matched. Fixed the layout of the customer conversations and the build log format. Finished RETRO and the known limitations in the README, and prepared the final submission.
**Learned:** A price list goes stale within days, so the date next to each price matters more than the price.
**Stuck on:** I could not confirm the Batch discount for three of the four new OpenAI models, so it is marked as an assumption in the README.
**Tomorrow:** Final check of the live site and the repo, then submit.