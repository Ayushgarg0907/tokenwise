# Go-to-market

This is a plan, not a result. No channel below has been tested yet, and no number here is a measurement.

## Exact target user

A **senior backend engineer or tech lead at a Series A to Series B startup (20 to 200 people)** that already runs an LLM feature in production and pays $2,000 to $20,000 a month in API fees. A second user is a **technical founder or CTO at a seed-stage company** who personally reads the invoice. Both have the authority to change a model name in a config file. One of the people I spoke to (see `CUSTOMER_CONVERSATIONS.md`) said the employer pays the bill, so the person who picks the model does not always see the cost. The report is made to be forwarded to the person who does.

## The moment they need it

The monthly invoice from OpenAI or Anthropic is higher than last month and someone in finance or the founder asks why. Or they have just added a second feature (summarising, classification) and wonder if it really needs the biggest model. They search for things like "reduce OpenAI API cost", "GPT-4o vs Claude Sonnet cost per request", "prompt caching savings calculator", "cheapest model for classification" and "batch API discount".

## Where they spend time

- Hacker News (Show HN, and Ask HN threads on LLM costs)
- Reddit: r/OpenAI, r/ClaudeAI, r/ChatGPTCoding and r/LLMDevs
- Discord servers of LangChain, LlamaIndex and Latent Space
- Newsletters: Latent Space, TLDR AI and The Pragmatic Engineer
- X lists of AI engineers who post about shipping LLM products
- Indie Hackers for the founder user

## First 100 users in 30 days, no paid budget

- **Week 1:** Post a Show HN with one real anonymised example report. Answer 10 existing "how do I cut my API bill" threads on Reddit with a useful answer first and the link second, following each community's rules.
- **Week 2:** Send 30 personal messages to people who recently posted about an LLM bill, offering to run their numbers by hand. Ask three of them to try the tool and tell me what is wrong.
- **Week 3:** Publish one post, "What 10 real workloads would save", using reports shared with permission. Submit the tool to two "awesome LLM tools" lists on GitHub.
- **Week 4:** Post the three most surprising results as an X thread, and reply to every comment.
- The share link has a preview image with the savings number, so each report can bring in the next visitor.

Target: 100 people who create a report. Visits will be higher.

## One channel only Meterline could use

Meterline runs a routing gateway, so it sees real traffic. It can put the report inside its own product: an invoice email or dashboard card that says "your bill could be $X lower", filled with real token counts and not guesses. No outside tool has that data.

## What good week-1 numbers look like

These are targets, not forecasts: 300 visits, 100 reports created, 15 emails left, 20 opens of shared links, and at least 1 lead with more than $1,000 a month in savings. If I get fewer than 30 reports in week 1, the channels are wrong and I change them before building anything.
