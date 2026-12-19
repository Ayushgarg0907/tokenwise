# Customer Conversations

## Conversation 1: A., backend developer

**Who:** A., backend developer, larger company
**Monthly LLM spend:** Unknown (company-provided subscription; employer pays for usage)
**Date and length:** 16 December 2026, 15-minute phone call

I spoke with A., a backend developer, who said AI plays a major role in his daily development work. Approximately 70% of his code is written with AI assistance. His company provides the AI subscription and manages the expenses, so he does not know the exact monthly spending or API bill.

He recently tried GPT-5 but was not satisfied with its coding performance because it generated frequent errors. He therefore prefers Claude for his development work. He also explained that developers generally use the AI tools provided by their company rather than independently choosing and paying for different subscriptions. His experience shows that coding accuracy and reliability matter when developers choose an AI model, not only price.

**What he told me (paraphrased, confirmed by him; not word-for-word):**

- He uses AI for around 70% of his coding work.
- GPT-5 gave him frequent coding errors.
- His company provides the subscription, so he does not know the monthly spending.

**Most surprising thing:** Despite using AI for about 70% of his coding, he has no visibility into the company's actual AI spending.

 **What it changed in my product:** I added a warning to code-generation recommendations: cheaper models can lose accuracy, so users should test before switching. (commit: "feat: add quality warning for codegen recommendations")
- "I choose the LLM based on the complexity of the task, response accuracy, speed, and how well it integrates with my backend systems."
- "My biggest concern about cost is the expense of API usage at scale, especially when applications handle a large number of requests."

## Conversation 2: C., software developer

**Who:** C., software developer, larger company
**Monthly LLM spend:** Unknown (company-funded AI usage)
**Date and length:** 16 December 2026, 12-minute phone call

I spoke with C., a software developer, who explained that his team selects AI models according to the requirements of each task. They do not depend on a single model for every development activity. Instead, they choose different AI tools based on what a particular task needs.

He mentioned that the company provides AI subscriptions and pays for the usage, so he does not know the exact monthly expenses. However, he said AI costs can become very high. By his own estimate, these expenses can sometimes be comparable to employee salaries or even higher. Because of this, his team tries to match tools to tasks rather than using expensive models for everything.

**What he told me (paraphrased, confirmed by him; not word-for-word):**

- His team selects AI models according to the requirements of each task.
- He does not know the exact monthly cost because the company pays for it.
- In his estimate, AI expenses can sometimes be as high as employee salaries or more.

**Most surprising thing:** He estimated that company AI expenses can sometimes be comparable to or higher than employee salary costs, even though nobody on his team can see the number.

**What it changed in my product:** I explained the routing lever in plain words on the results page: use a cheaper model for simple requests and keep the expensive one for hard ones. (commit: "feat: explain routing in plain words on results page")
- "I select a model by comparing its performance, coding capabilities, reliability, and response time for the specific task."
- "What bothers me most about the cost is paying for premium models when simpler and cheaper models can sometimes deliver similar results."

## Conversation 3: S., freelance developer

**Who:** S., freelance developer, solo / independent
**Monthly LLM spend:** Approximately ₹2,400–₹2,500 for a Claude subscription in each month he has a project, plus project-dependent API costs (amount not recorded). All self-funded.
**Date and length:** 17 December 2026, 20-minute face-to-face conversation

I spoke with S., a freelance developer who strongly prefers Claude because he trusts its capabilities and reliability. Whenever he gets a new project, he buys a one-month Claude subscription costing about ₹2,400–₹2,500. He considers it worthwhile because it saves time and helps him finish more work.

He explained that Claude can handle several development tasks, including database connectivity, which makes his workflow easier. He also feels that websites built with Claude often look more attractive than those made with other tools.

I also asked who pays the API costs when he builds client projects. He said he pays them himself, not the client or another company. So both the subscription and the API usage directly affect his freelance project costs.

**What he told me (paraphrased, confirmed by him; not word-for-word):**

- He buys Claude's monthly subscription whenever he gets a project.
- Claude handles multiple tasks, including database connectivity.
- He pays the API expenses for his client projects himself.

**Most surprising thing:** He personally pays for both his AI subscription and the API usage in client projects because he believes the productivity gain justifies the expense.
**What it changed in my product:** I added a line on the home page saying the tool compares API pricing and does not cover chat subscriptions such as Claude Pro. (commit: "feat: clarify API-only scope on home page")
---

## Ideas from these conversations that I have not built

These are possible next steps. None of them is in the product today.

- A model reliability comparison for coding tasks (from A.). It would need trustworthy benchmark data first.
- A freelancer view that adds subscription and per-project API costs together (from S.).
- "I usually choose an LLM based on the project requirements, output quality, and available budget."
- "My biggest concern is the unpredictable cost of API usage, as frequent requests can quickly increase expenses, especially when working on projects with limited budgets."