# Retrospective

> **DRAFT. Ayush: read every line, change anything that is not true, and fill the [BRACKETS] with your own words and numbers before submitting.** This file is meant to be an honest account, so it is better to be plain than impressive.

## Summary

I built Tokenwise, a free tool that estimates how much a team could save on LLM API costs. It has a form, a plain-English intake, a deterministic cost engine, a results page, lead capture, and a shareable report with a preview image. It is deployed at https://tokenwise-drab.vercel.app. Lighthouse on mobile: 100 / 100 / 96 on the home page and 100 / 96 / 96 on a report.

## How AI tools were used (honest account)

**Most of the code and the technical documents were written by an AI assistant (Claude), working from the assignment brief.** That includes the project scaffold, the cost engine, the schemas, the tests, the CI workflow, and the first drafts of README, ARCHITECTURE, PROMPTS, PRICING_SOURCES, MODEL_TIERS, TESTS, and the business documents (LANDING_COPY, UNIT_ECONOMICS, METRICS, GTM).

What I did myself:

- Set up the machine and ran the project (Node, git, GitHub, PowerShell), and fixed the problems that came up along the way.
- Created the Supabase, Resend, Gemini and Vercel accounts and set the keys and environment variables.
- Debugged the live problems with the assistant, using real error messages (details below).
- Talked to the people for `CUSTOMER_CONVERSATIONS.md`, and chose which conversations to include. I made three product changes because of them.
- Tested the live site, ran Lighthouse, and took the screenshots.
- Made the commits, and wrote my own build log entries.
- Chose what to leave out: I did not include one conversation because the person does not pay for an API, and I removed real names and company names from the public repo.

What I understand well, and what I am still unsure about:

- I understand the basic idea of the cost engine: it applies savings in a fixed order (cheaper model, routing, caching, batch, committed discount) so the same saving is never counted twice.
- I understand why the report link holds the workload and not my database: it keeps email and company out of the public page.
- I understand why the AI is used only for the intake and not for the money math: the numbers have to be repeatable.
- I am less sure about the finer details, such as how the tiers table decides which cheaper models count as "good enough" for a task, and how the in-memory rate limit would behave on several servers.

**Where the assistant could not be trusted without checking:**

- Model names and prices. The first version used prices from the assistant's memory, and several models no longer existed. I had them rewritten from the providers' official pricing pages on 17 Dec 2026. Those pages were read by the assistant, so I should re-check them myself. The Groq prices were not verified and are marked as such.
- Interview content. The assistant refused to invent customer conversations or quotes. The notes in `CUSTOMER_CONVERSATIONS.md` are from my real conversations and are paraphrased where I did not get exact words.

## What went wrong

1. **Outdated prices.** See above. Lesson: take prices only from the official page and record the date.
2. **AI intake failed with a billing error.** The Anthropic account had no credit. I switched the intake to Gemini's free tier, which also meant choosing a model that was still available to new users (the first one I tried had been withdrawn).
3. **Saving a lead failed on the live path.** Supabase returned `permission denied for table leads`. I added error logging first, which showed the exact cause, then granted the server role access and recorded the grant in `supabase/schema.sql`. Lesson: log the real error, do not guess.
4. **The share image text overlapped.** The headline "Already efficient" wrapped onto two lines. Found by opening the live image. Fixed by shrinking long headlines.
5. **The image route crashed on my Windows machine** but worked on Vercel. I did not fix the local bug. I verified on the deployed Linux build instead.
6. **Secrets appeared in screenshots I shared.** I rotated the Resend, Supabase and Anthropic keys and deleted the old ones. Lesson: never screenshot `.env.local`.
7. **A stray notes file with a real person's name was committed** to the public repo. I removed it and rewrote the git history to remove it from old commits too.
8. **Confirmation emails reach only my own address.** Resend's free tier without a verified domain only delivers to the account owner. Other leads are saved and the form still confirms. This is written under Known limitations in the README. I did not buy a domain.
9. I lost time on setup problems on Windows (wrong folder in PowerShell, a file saved with the wrong extension, a few typos in commands). Each one was small, but together they cost hours on day one and two.

## What I would do differently

- Check prices and model availability on day one, before writing any code that depends on them.
- Talk to customers earlier. The three product changes I made came late, on day 3.
- Add real counters (reports, intake success, shares) so `METRICS.md` is measured, not planned.
- Verify an email domain early so the whole lead flow can be tested with any address.

## What I learned
- A tool that says "you are already fine" is more believable than one that always finds savings.
- Real errors beat guessing: the lead bug was fixed in minutes once I logged the real error message.
- Deploying early finds bugs that local testing hides, such as the share image problem.
- Prices and model names change fast, so every price needs a source and a date.
- Keys and personal data need care from the start: a screenshot can leak a secret.

## Intake prompt test notes

Tests I ran against the live plain-English intake (more in `PROMPTS.md`):

- "support bot on GPT-4o, 20k chats a month" was mapped to the closest listed model and the guessed fields were marked "inferred".
- A prompt-injection style input did not leak the system prompt or change the output format.
- Nonsense input still produced a default form rather than an error. That is acceptable but not ideal.
- Some guessed fields were not always marked as inferred.

## Time

 Total:  9 hours across 6 days (see BUILD_LOG.md for each day).
