# Metrics

Most people will use this tool once or twice a year, when a bill surprises them. Daily active users would measure the wrong thing: a good visit is short and ends with an answer.

## North Star

**Qualified leads per week.** A qualified lead is an email left on a report that shows more than $1,000 a month in savings. It is the one event that means the tool found real savings and the user trusted it enough to share an email, which is what Meterline pays for.

## Three input metrics that drive it

1. **Report completion rate**: visitors who reach a results page, divided by visitors who land on the home page. If this is low, the form or the AI intake is too hard.
2. **Qualified report rate**: reports showing more than $1,000 a month in savings, divided by all reports. This tells me whether the audience is right. If most reports say "already efficient", I am reaching the wrong people.
3. **Capture rate on qualified reports**: emails left, divided by qualified reports. This tells me whether the results page and the Meterline offer earn trust.

A fourth number I also watch, because it is the growth loop: **opens of shared links by someone other than the creator**.

## What I would instrument first

Only the `leads` table exists today, which gives the North Star and metric 3. Next I would add four anonymous counters with no personal data: `report_created`, `intake_failed_fallback`, `email_submitted` and `shared_link_opened`. That is a few lines of code and gives all the input metrics.

## What number would make me change direction

After the first 500 reports, if **fewer than 5% are qualified**, the tool is reaching people with small bills and I change the audience, the GTM channels and the message, not the product. If **capture on qualified reports is under 10%**, the offer or the page is wrong and I rewrite the results page before spending more on traffic. If **more than 60% of reports say "already efficient"**, I treat that as a sign the estimates are too cautious or the audience too small, and I check the assumptions in `PRICING_SOURCES.md` and the engine.
