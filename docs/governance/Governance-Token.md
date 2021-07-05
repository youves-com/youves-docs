---
title: Governance Tokens
---
import useBaseUrl from "@docusaurus/useBaseUrl";

## Introduction

The platform includes the YOU governance token, which users of the platform may solicit under certain conditions. No purchase price is due and the token does not represent a claim against an issuer. The governance token is used to vote on governance items of the platform and to distribute platform profits. 

## Governance Token Claims

There is a given number of governance tokens (YOU tokens) available that minters can claim every second. The number of available governance tokens is defined by a schedule. In the first 104 weeks after the launch of the platform 40,000 tokens can be claimed every week, this is equivalent to 0.066137566137 tokens per second. The time span is chosen as a multiple of 52 weeks, roughly one year, to avoid further complications with . The weekly number is reduced by 50% after every 104 week span. 
(e.g. 20,000 per week in weeks 105 - 208 and 10,000 per week in weeks 209 - 312). An additional 12.50% of governance tokens are created and go to the developer ubinetic AG for the creation and maintenance of the platform in perpetuity. 

Governance tokens are awarded at no cost to minters based upon the amount of minters' locked-up collateral. They can be solicited by minters in intervals of their choice. Minters have, however, no obligation to actually collect them. Unclaimed governance tokens have no expiration date and minters can claim them even years later.

|52 week range|Governance Tokens per Week Rest of World|Governance Tokens per Week ubinetic|
|:---|:---|:---|
|1| 40,000.00 | 5,000.00 |
|2| 40,000.00 | 5,000.00 |
|3| 20,000.00 | 2,500.00 |
|4| 20,000.00 | 2,500.00 |
|5| 10,000.00 | 1,250.00 |
|6| 10,000.00 | 1,250.00 |
|7| 5,000.00 | 625.00 |
|8| 5,000.00 | 625.00 |
|9| 2,500.00 | 312.50 |
|10| 2,500.00 | 312.50 |
|…|||

### Example Early Adoption
The geometrically decaying avaiability of governance tokens combined with a potential growth rate of minted amounts makes early addoption of the platform particularly rewarding.

#### Early Adoption YOU Token Claims

1. We start with the following assumptions:
    - Each month is 30.33 days to not have to accound for different number of days per month and to have a 364 day (=52 weeks) year.
    - The minted amount on the platform starts at uUSD 100,000 and grows for 22.5% per month until the end of month 24. 
    - After that, the growth slows down and the minted amount grows by 5% per month.
    - Minter a mints uUSD 20,000 for 9 months from month 3 until month 11 and claims his share of YOU governance tokens.
    - Minter b mints uUSD 1,000,000, an amount 50 times higher than minter a, for 9 months 2 years after minter a from month 27 until month 35 and claims his share of YOU governance tokens.
2. The governance tokens available for claim per second half after 104 weeks. So a given share, say 5%, of the overall minted amount will result in only half of the claimable YOU tokens.
3. The growth rate in the minted amounts and also the decrease in YOU tokens available for claim results in a remarkably smaller stake of YOU tokens for minter b, despite the 50 times higher capital investment.

<img alt="YOU Token Distribution" src={useBaseUrl("/img/early_adopt_YOU_12mth.svg")} />

<img alt="YOU Token Distribution" src={useBaseUrl("/img/early_adopt_YOU_12mth.svg")} />

#### Early Adoption Profit Share

1. We start with the following assumptions:
    - We continue on the same example, so the assumptions from the YOU token claims example above are still valid.
    - There is a churn of 1% per month in the minted amounts, leading to additional minting fees on the churned amounts.
    - The annual interest rate difference is 1.50%, per month difference is roughly 0.12%.
    - There is no activation of the stability mechanism during the 36 months period.
2. A's early participation in minting and the claimed YOU tokens lead a to ongoing participation in the profit share of the platform through the stability mechanism.

<img alt="Profit Share" src={useBaseUrl("/img/profit_share_12mth.svg")} />

<img alt="Profit Share" src={useBaseUrl("/img/profit_share_36mth.svg")} />

#### Data Table

|month|total minted|minted a|minted% a|#YOU claim a|total #YOU a|total YOU% a [right axis]|minted b|minted% user b|#YOU claim b|total #YOU b|total YOU% b [right axis]|YOU for claim|total YOU|
|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|
|1| 100,000.00 | -   |0.00%| -   | -   |0.00%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 5,184,000.00 |
|2| 122,500.00 | -   |0.00%| -   | -   |0.00%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 10,368,000.00 |
|3| 150,062.50 | 20,000.00 |13.33%| 604,548.10 | 604,548.10 |3.89%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 15,552,000.00 |
|4| 183,826.56 | 20,000.00 |10.88%| 493,508.66 | 1,098,056.76 |5.30%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 20,736,000.00 |
|5| 225,187.54 | 20,000.00 |8.88%| 402,864.21 | 1,500,920.97 |5.79%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 25,920,000.00 |
|6| 275,854.74 | 20,000.00 |7.25%| 328,868.74 | 1,829,789.71 |5.88%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 31,104,000.00 |
|7| 337,922.05 | 20,000.00 |5.92%| 268,464.28 | 2,098,253.99 |5.78%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 36,288,000.00 |
|8| 413,954.51 | 20,000.00 |4.83%| 219,154.51 | 2,317,408.51 |5.59%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 41,472,000.00 |
|9| 507,094.28 | 20,000.00 |3.94%| 178,901.64 | 2,496,310.15 |5.35%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 46,656,000.00 |
|10| 621,190.49 | 20,000.00 |3.22%| 146,042.16 | 2,642,352.31 |5.10%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 51,840,000.00 |
|11| 760,958.35 | 20,000.00 |2.63%| 119,218.09 | 2,761,570.40 |4.84%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 57,024,000.00 |
|12| 932,173.98 | -   |0.00%| -   | 2,761,570.40 |4.44%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 62,208,000.00 |
|13| 1,141,913.12 | -   |0.00%| -   | 2,761,570.40 |4.10%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 67,392,000.00 |
|14| 1,398,843.58 | -   |0.00%| -   | 2,761,570.40 |3.81%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 72,576,000.00 |
|15| 1,713,583.38 | -   |0.00%| -   | 2,761,570.40 |3.55%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 77,760,000.00 |
|16| 2,099,139.64 | -   |0.00%| -   | 2,761,570.40 |3.33%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 82,944,000.00 |
|17| 2,571,446.06 | -   |0.00%| -   | 2,761,570.40 |3.13%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 88,128,000.00 |
|18| 3,150,021.43 | -   |0.00%| -   | 2,761,570.40 |2.96%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 93,312,000.00 |
|19| 3,858,776.25 | -   |0.00%| -   | 2,761,570.40 |2.80%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 98,496,000.00 |
|20| 4,727,000.90 | -   |0.00%| -   | 2,761,570.40 |2.66%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 103,680,000.00 |
|21| 5,790,576.11 | -   |0.00%| -   | 2,761,570.40 |2.54%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 108,864,000.00 |
|22| 7,093,455.73 | -   |0.00%| -   | 2,761,570.40 |2.42%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 114,048,000.00 |
|23| 8,689,483.27 | -   |0.00%| -   | 2,761,570.40 |2.32%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 119,232,000.00 |
|24| 10,644,617.01 | -   |0.00%| -   | 2,761,570.40 |2.22%| -   |0.00%| -   | -   |0.00%| 5,184,000.00 | 124,416,000.00 |
|25| 11,176,847.86 | -   |0.00%| -   | 2,761,570.40 |2.17%| -   |0.00%| -   | -   |0.00%| 2,592,000.00 | 127,008,000.00 |
|26| 11,735,690.25 | -   |0.00%| -   | 2,761,570.40 |2.13%| -   |0.00%| -   | -   |0.00%| 2,592,000.00 | 129,600,000.00 |
|27| 12,322,474.76 | -   |0.00%| -   | 2,761,570.40 |2.09%| 1,000,000.00 |8.12%| 184,053.94 | 184,053.94 |0.14%| 2,592,000.00 | 132,192,000.00 |
|28| 12,938,598.50 | -   |0.00%| -   | 2,761,570.40 |2.05%| 1,000,000.00 |7.73%| 175,289.46 | 359,343.40 |0.27%| 2,592,000.00 | 134,784,000.00 |
|29| 13,585,528.42 | -   |0.00%| -   | 2,761,570.40 |2.01%| 1,000,000.00 |7.36%| 166,942.35 | 526,285.75 |0.38%| 2,592,000.00 | 137,376,000.00 |
|30| 14,264,804.85 | -   |0.00%| -   | 2,761,570.40 |1.97%| 1,000,000.00 |7.01%| 158,992.71 | 685,278.46 |0.49%| 2,592,000.00 | 139,968,000.00 |
|31| 14,978,045.09 | -   |0.00%| -   | 2,761,570.40 |1.94%| 1,000,000.00 |6.68%| 151,421.63 | 836,700.09 |0.59%| 2,592,000.00 | 142,560,000.00 |
|32| 15,726,947.34 | -   |0.00%| -   | 2,761,570.40 |1.90%| 1,000,000.00 |6.36%| 144,211.08 | 980,911.17 |0.68%| 2,592,000.00 | 145,152,000.00 |
|33| 16,513,294.71 | -   |0.00%| -   | 2,761,570.40 |1.87%| 1,000,000.00 |6.06%| 137,343.88 | 1,118,255.05 |0.76%| 2,592,000.00 | 147,744,000.00 |
|34| 17,338,959.45 | -   |0.00%| -   | 2,761,570.40 |1.84%| 1,000,000.00 |5.77%| 130,803.70 | 1,249,058.75 |0.83%| 2,592,000.00 | 150,336,000.00 |
|35| 18,205,907.42 | -   |0.00%| -   | 2,761,570.40 |1.81%| 1,000,000.00 |5.49%| 124,574.95 | 1,373,633.70 |0.90%| 2,592,000.00 | 152,928,000.00 |
|36| 19,116,202.79 | -   |0.00%| -   | 2,761,570.40 |1.78%| -   |0.00%| -   | 1,373,633.70 |0.88%| 2,592,000.00 | 155,520,000.00 |
