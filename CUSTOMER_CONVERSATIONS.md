# Customer Conversations

Three real conversations with people who use LLMs in their work. Initials only. The quotes are copied exactly, without edits, from the messages each person sent me after the call.

## Conversation 1: A., backend developer

**Who:** A., backend developer, larger company
**Monthly LLM spend:** Unknown. His employer pays for the AI subscription, so he cannot see the bill.
**Date and length:** 16 December 2026, 15-minute phone call

A. said about 70% of his code is written with AI help. He recently tried GPT-5 but found it made frequent coding errors, so he prefers Claude. He uses the tools his company provides and does not choose or pay for them himself, so he has no idea what they cost. For him, accuracy and reliability matter more than price when picking a model.

**Quotes:**

> "I choose the LLM based on the complexity of the task, response accuracy, speed, and how well it integrates with my backend systems."
>
> "My biggest concern about cost is the expense of API usage at scale, especially when applications handle a large number of requests."

**Most surprising thing:** Although he uses AI for about 70% of his coding, he has no visibility into the company's actual AI spending.

**What it changed in my product:** I added a warning to code-generation recommendations: cheaper models can lose accuracy, so users should test before switching. (commit: "feat: add quality warning for codegen recommendations")

## Conversation 2: C., software developer

**Who:** C., software developer, larger company
**Monthly LLM spend:** Unknown. The company funds the AI usage.
**Date and length:** 16 December 2026, 12-minute phone call

C. said his team picks AI models by what each task needs and does not use one model for everything. The company pays for the AI subscriptions, so he does not know the monthly cost. His own estimate is that AI costs can sometimes be as high as employee salaries, or higher. Because of this his team tries to match tools to tasks instead of using expensive models for everything.

**Quotes:**

> "I select a model by comparing its performance, coding capabilities, reliability, and response time for the specific task."
>
> "What bothers me most about the cost is paying for premium models when simpler and cheaper models can sometimes deliver similar results."

**Most surprising thing:** He estimated that company AI expenses can sometimes be comparable to or higher than salary costs, even though nobody on his team can see the number.

**What it changed in my product:** I explained the routing lever in plain words on the results page: use a cheaper model for simple requests and keep the expensive one for hard ones. (commit: "feat: explain routing in plain words on results page")

## Conversation 3: S., freelance developer

**Who:** S., freelance developer, solo
**Monthly LLM spend:** About ₹2,400 to ₹2,500 for a Claude subscription in each month he has a project, plus API costs that depend on the project (amount not recorded). All paid by him.
**Date and length:** 17 December 2026, 20-minute face-to-face conversation

S. strongly prefers Claude because he trusts its capabilities and reliability. Whenever he gets a new project he buys a one-month Claude subscription for about ₹2,400 to ₹2,500, because it saves him time. He says Claude handles several tasks, including database connectivity, and that sites built with it often look better. When he builds client projects he pays the API costs himself, not the client, so both the subscription and the API usage come straight out of his project income.

**Quotes:**

> "I usually choose an LLM based on the project requirements, output quality, and available budget."
>
> "My biggest concern is the unpredictable cost of API usage, as frequent requests can quickly increase expenses, especially when working on projects with limited budgets."

**Most surprising thing:** He pays for both his AI subscription and the API usage in client projects out of his own pocket, because he believes the productivity gain justifies the expense.

**What it changed in my product:** I added a line on the home page saying the tool compares API pricing and does not cover chat subscriptions such as Claude Pro. (commit: "feat: clarify API-only scope on home page")

## Ideas from these conversations that I have not built

These are possible next steps. None of them is in the product today.

- A model reliability comparison for coding tasks (from A.). It would need trustworthy benchmark data first.
- A freelancer view that adds subscription and per-project API costs together (from S.).
