# Landing copy

This is the copy used on the home page (`src/app/page.tsx`). The hero and subheadline below are exactly what is live.

## Hero (9 words)

**How much of your LLM bill can you cut?**

## Subheadline (21 words)

Describe your workload in plain English. Get a cost breakdown, cheaper model options and missing savings levers in seconds. No login.

## Call to action

Primary button: **Show my savings**
Secondary button (above the form): **Fill the form for me**

## Scope line (live on the page)

This tool compares API pricing. Chat subscriptions such as Claude Pro or ChatGPT Plus are not covered.

## Social proof

> **MOCKED, NOT REAL CUSTOMERS.** The three quotes below are illustrative placeholders written for this page. They are not from real people and must be replaced or removed before any public launch.

- "I did not know the same model was cheaper on a different provider for my exact task." (mock: engineering lead, seed-stage startup)
- "The caching line alone was worth the two minutes." (mock: backend developer)
- "It told me my setup was already fine. That is why I trust the other numbers." (mock: founder, small team)

Real feedback from three people who use LLMs in their work is in `CUSTOMER_CONVERSATIONS.md`. It is not quoted here because those notes are paraphrased and given in confidence.

## FAQ

### 1. Is my data stored?

Only what you choose to give us.

- **The report link** contains your workload numbers (line names, models, volumes). It does not contain your email or company. Anyone with the link can open the report, so do not put anything secret in a line name.
- **The plain-English box**: your text is sent to Google's Gemini API (free tier) to turn it into form fields. We do not save that text in our database. Google's free-tier terms say submitted content may be used to improve their products, so do not paste secrets or company names. The input is limited to 1,500 characters.
- **The email form** (optional, after you see results): email, and company, role and monthly spend band if you fill them in, are stored in our database together with the report id, so we can send you the report link. To have your entry deleted, write to the contact email shown on the page if one is set, otherwise open an issue on the project's GitHub page (https://github.com/Ayushgarg0907/tokenwise/issues) and ask for deletion.

### 2. How accurate is this?

It is an estimate, not a quote. It uses public list prices, which can change. Three assumptions are built in: 90% of cacheable tokens hit the cache, a cheaper "easy request" model can take 30% to 50% of traffic when routing applies, and a flat 20% committed-capacity discount. If you leave a field empty, the AI intake guesses it and marks it "inferred", and you should check those. The tool also cannot test model quality on your data. Run your own evals before you switch.

### 3. Do I need an account?

No. There is no login. You only give an email if you want the report sent to you.

### 4. Which providers are covered?

OpenAI, Anthropic, Google, Mistral, DeepSeek and Groq. Sources and check dates are in `PRICING_SOURCES.md`. Chat subscriptions are not covered.

### 5. Why is it free, and who is Meterline?

The tool is free. Meterline (a fictional company for this project) helps teams with large LLM bills. When the tool finds more than $1,000 a month in savings, it mentions Meterline. When it finds under $50 a month, it says so honestly and offers a price-drop alert instead of a sales pitch.
