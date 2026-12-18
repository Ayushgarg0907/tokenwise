## Day 1 — 2026-12-15
**Hours worked:** 1.25
**Shipped today:** Read the brief, generated the initial Next.js + TypeScript project with an AI assistant (cost engine, 
  intake route, results page, tests, CI), ran it locally, upgraded Next.js to a patched version, pushed the first commit with 
  green CI.
**Learned:** npm commands must be run inside the project folder that has package.json. Used git init, add, commit and push 
             for the first time on this project. CI on GitHub Actions runs lint, type-check and tests on every push.
**Stuck on:** Running npm install in the wrong folder.
**Tomorrow:** Verify prices against official pages, get API keys, start customer conversations.
## Day 2 – 2026-12-16

Hours: [1]

- Messaged friends who use LLMs in their work and asked for a short conversation about how they use and pay for them.
- Talked to them (calls and messages) and collected their feedback on how they choose models and what they spend.
- Kept my notes from each conversation so I could write them up properly the next day.
- One conversation was with a student who only uses a consumer chat app, so I left it out of the customer notes because he does not pay for an API.
## Day 3 – 2026-12-17

Hours: [2 ]

-  - Wrote up three of the conversations in CUSTOMER_CONVERSATIONS.md (initials only, with permission).
- Replaced outdated model names and prices with current ones from the official pricing pages (PRICING_SOURCES.md, MODEL_TIERS.md, tests).
- Fixed commit names in CUSTOMER_CONVERSATIONS.md so they match the real git history.

## Day 4 – 2026-12-18

Hours: [2.5]

- Switched the plain-English intake to Gemini's free tier because the Anthropic account had no credit.
- Lead saving failed with a Supabase "permission denied" error. I added logging, found the cause, granted access to the service role, and added the grant to supabase/schema.sql.
- Deployed to Vercel: https://tokenwise-drab.vercel.app
- Tested the live site: intake, report, saving an email and the confirmation email.
- The share image text wrapped and overlapped on "Already efficient". Fixed so long headlines stay on one line.
- Rotated the Resend, Supabase and Anthropic keys after they showed up in a screenshot.
- Lighthouse (mobile): home 100 / 100 / 96, report 100 / 96 / 96 (performance / accessibility / best practices).
- Added the live URL, screenshots and a "known limitations" section to the README.
- Removed a stray notes file from the repo, including its history, so a private person's name is not public.