# Unit economics

Every number below is an **assumption**, not a measurement. The product has no real traffic yet. The point is to show the math, so each number can be replaced when real data arrives.

## What a converted customer is worth to Meterline

Assume a typical qualified customer has **$10,000 a month of API spend at list price**. With Meterline's committed capacity at 20% off list (the assumption in the brief), the customer pays **$8,000 a month**, so Meterline's revenue is **$96,000 a year** per customer.

Assume Meterline's gross margin on this resold capacity is **15% of revenue**. That is $1,200 a month, or $14,400 a year. Assume an average customer stays **18 months**. Lifetime gross profit is therefore 1,200 x 18 = **$21,600**. As a rule of thumb, acquiring a customer should cost under a third of that, so the cost ceiling is **$7,200**.

## Cost to acquire, by channel (from GTM.md)

There is no paid budget, so the cost is my time, valued at **$40 an hour**. API cost per report is about $0.001 to $0.003 and can be ignored.

| Channel | Hours a month | Cost | Reports it brings | Cost per report |
|---|---|---|---|---|
| Community posts (HN, Reddit) | 15 | $600 | 300 | $2.00 |
| Direct outreach | 12 | $480 | 60 | $8.00 |
| Content and X thread | 10 | $400 | 120 | $3.33 |
| Meterline in-product email | 2 | $80 | 400 | $0.20 |
| **Total** | 39 | **$1,560** | **880** | **$1.77 blended** |

## Conversion needed: report, then call booked, then paying customer

Cost per paying customer = cost per report / (share of reports that book a call x share of calls that pay).

To stay under the $7,200 ceiling, the two shares multiplied must be at least 1.77 / 7,200 = **0.025%**, or about **1 paying customer per 4,000 reports**. That is a very low bar.

A plausible case: **2% of reports book a call, and 15% of calls pay**. Multiplied, that is 0.3%, or 3 customers per 1,000 reports. The cost per paying customer is 1.77 / 0.003 = **about $590**, against $21,600 of lifetime gross profit. So profitability is not the risk. **Getting enough reports is.**

## What must be true for $1M ARR in 18 months

At $96,000 revenue a customer, $1M ARR needs **11 paying customers** live by month 18.

- At 0.3% (the plausible case): 11 / 0.003 = about **3,700 reports** in total, or about **250 a month**.
- At 0.05% (a pessimistic case, 1 customer per 2,000 reports): about **22,000 reports**, or about **1,500 a month**, or **50 a day**.

So three things have to be true. First, the tool must find more than $1,000 a month in savings for a meaningful share of visitors, because without that there is no call to book. Second, average customer spend must be near $10,000 a month, not $1,000. Third, traffic must reach roughly 50 reports a day by month 6 and hold. If any one of these is wrong, the $1M figure is out of reach. The conversion shares, the $10,000 spend and the 15% margin are the numbers I trust least and would measure first (see `METRICS.md`).
