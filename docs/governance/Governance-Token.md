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

|52 week range|Governance Tokens per Week Rest of World|Governance Tokens per Week ubinetic|Governance Tokens per Week Total|
|:---|:---|:---|:---|
|1| 40,000.00 | 5,000.00 | 45,000.00 |
|2| 40,000.00 | 5,000.00 | 45,000.00 |
|3| 20,000.00 | 2,500.00 | 22,500.00 |
|4| 20,000.00 | 2,500.00 | 22,500.00 |
|5| 10,000.00 | 1,250.00 | 11,250.00 |
|6| 10,000.00 | 1,250.00 | 11,250.00 |
|7| 5,000.00 | 625.00 | 5,625.00 |
|8| 5,000.00 | 625.00 | 5,625.00 |
|9| 2,500.00 | 312.50 | 2,812.50 |
|10| 2,500.00 | 312.50 | 2,812.50 |
|…||||

### Example Early Adoption
The geometrically decaying avaiability of governance tokens combined with a potential growth rate of minted amounts makes early addoption of the platform particularly rewarding.

#### Early Adoption YOU Token Claims

1. We start with the following assumptions:
    - Each month is 30.33 days to not have to accound for different number of days per month and to have a 364 day (=52 weeks) year. This simplifies the calculations without creating material differences.
    - The minted amount on the platform starts at uUSD 100,000 and grows for 22.5% per month until the end of month 24. 
    - After that, the growth slows down and the minted amount grows by 5% per month.
    - Minter a mints uUSD 20,000 for 9 months from month 3 until month 11 and claims his share of YOU governance tokens.
    - Minter b mints uUSD 1,000,000, an amount 50 times higher than minter a, for 9 months 23 months after minter a, from month 26 until month 34 and claims his share of YOU governance tokens.
2. The governance tokens available for claim per second half after 104 weeks. So a given share, say 5%, of the overall minted amount will result in only half of the claimable YOU tokens.
3. The growth rate in the minted amounts, and also the decrease in YOU tokens available for claim, result in a remarkably smaller stake of YOU tokens for minter b, despite the 50 times higher capital investment.


In the first 12 months only minter a is active.
<img alt="YOU Token Distribution" src={useBaseUrl("/img/early_adopt_YOU_12mth.svg")} />

When looking at the first 36 months, minter a's minting contribution is so small, it is barely noticeable.
<img alt="YOU Token Distribution" src={useBaseUrl("/img/early_adopt_YOU_36mth.svg")} />

#### Early Adoption Profit Share

1. We start with the following assumptions:
    - We continue on the same example, so the assumptions from the YOU token claims example above are still valid.
    - There is a churn of 1% per month in the minted amounts, leading to additional minting fees on the churned amounts.
    - The annual interest rate difference is 1.50%, per month difference is roughly 0.12%.
    - There is no activation of the stability mechanism during the 36 months period.
2. As in the earlier example above, minter a's early participation in minting leads to a relatively high amount of YOU tokens in its posession early on. 
3. As a consequence, minter a can benefit from a relatively high ongoing participation in the profit share of the platform through the stability mechanism.
4. Minter b, despite its high minting amount never manages to catch up with minter a.

When only looking at the profit claims, it can be seen how minter a is significantly ahead of minter b, both on a total basis and also on a per period basis.
<img alt="Profit Share" src={useBaseUrl("/img/profit_share_claim_only_36mth.svg")} />

<img alt="Profit Share" src={useBaseUrl("/img/profit_share_36mth.svg")} />

#### Discounted Cash Flow Analysis Example

1. We start with the following assumptions:
    - We continue on the same example, so the assumptions from the two above example above are still valid.
    - We assume that the growth of by 5% per month continues until the end of month 72. So that the minted amount reaches roughly 111 million.
    - After that we assume zero growth in the minted amounts.  
    - We assume a 10% discount rate per annum.
    - For the calculation of the discounted feeswe simulate out to 600 months.
2. The  
3. Given these assumptions, we can calculate a projected level of fees per period, the projected fees per period per YOU token and finally the sum of discounted fees per YOU token.
4. The latter can serve as a rough indication of how a fundamental value of a YOU token might be constructed.   
5. These assumptions contain a lot of guess work. However, one of the crucial points is that given most reasonal assumptions of input parameters and using a discounted cash flow framework, the value of a YOU token is not zero.

<img alt="Period Fees" src={useBaseUrl("/img/period_fees_and_YOU_tokens.svg")} />

<img alt="Discounted Fees" src={useBaseUrl("/img/period_fees_per_YOU_and_discounted_fees.svg")} />

### Data Tables

#### Early Adoption YOU Token Claims

|month|total minted|minted a|minted% a|#YOU claim a|total #YOU a|total YOU% a [right axis]|minted b|minted% user b|#YOU claim b|total #YOU b|total YOU% b [right axis]|YOU for claim|total YOU|
|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|
|1| 100,000.00 | 20,000.00 |20.00%| -   | -   |0.00%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 45,000.00 |
|2| 122,500.00 | -   |0.00%| -   | -   |0.00%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 90,000.00 |
|3| 150,062.50 | 20,000.00 |13.33%| 5,331.11 | 5,331.11 |3.95%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 135,000.00 |
|4| 183,826.56 | 20,000.00 |10.88%| 4,351.93 | 9,683.04 |5.38%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 180,000.00 |
|5| 225,187.54 | 20,000.00 |8.88%| 3,552.59 | 13,235.63 |5.88%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 225,000.00 |
|6| 275,854.74 | 20,000.00 |7.25%| 2,900.08 | 16,135.71 |5.98%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 270,000.00 |
|7| 337,922.05 | 20,000.00 |5.92%| 2,367.41 | 18,503.12 |5.87%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 315,000.00 |
|8| 413,954.51 | 20,000.00 |4.83%| 1,932.58 | 20,435.70 |5.68%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 360,000.00 |
|9| 507,094.28 | 20,000.00 |3.94%| 1,577.62 | 22,013.32 |5.44%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 405,000.00 |
|10| 621,190.49 | 20,000.00 |3.22%| 1,287.85 | 23,301.17 |5.18%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 450,000.00 |
|11| 760,958.35 | 20,000.00 |2.63%| 1,051.31 | 24,352.47 |4.92%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 495,000.00 |
|12| 932,173.98 | -   |0.00%| -   | 24,352.47 |4.51%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 540,000.00 |
|13| 1,141,913.12 | -   |0.00%| -   | 24,352.47 |4.16%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 585,000.00 |
|14| 1,398,843.58 | -   |0.00%| -   | 24,352.47 |3.87%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 630,000.00 |
|15| 1,713,583.38 | -   |0.00%| -   | 24,352.47 |3.61%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 675,000.00 |
|16| 2,099,139.64 | -   |0.00%| -   | 24,352.47 |3.38%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 720,000.00 |
|17| 2,571,446.06 | -   |0.00%| -   | 24,352.47 |3.18%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 765,000.00 |
|18| 3,150,021.43 | -   |0.00%| -   | 24,352.47 |3.01%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 810,000.00 |
|19| 3,858,776.25 | -   |0.00%| -   | 24,352.47 |2.85%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 855,000.00 |
|20| 4,727,000.90 | -   |0.00%| -   | 24,352.47 |2.71%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 900,000.00 |
|21| 5,790,576.11 | -   |0.00%| -   | 24,352.47 |2.58%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 945,000.00 |
|22| 7,093,455.73 | -   |0.00%| -   | 24,352.47 |2.46%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 990,000.00 |
|23| 8,689,483.27 | -   |0.00%| -   | 24,352.47 |2.35%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 1,035,000.00 |
|24| 10,644,617.01 | -   |0.00%| -   | 24,352.47 |2.25%| -   |0.00%| -   | -   |0.00%| 45,000.00 | 1,080,000.00 |
|25| 11,176,847.86 | -   |0.00%| -   | 24,352.47 |2.21%| -   |0.00%| -   | -   |0.00%| 22,500.00 | 1,102,500.00 |
|26| 11,735,690.25 | -   |0.00%| -   | 24,352.47 |2.16%| 1,000,000.00 |8.52%| 1,704.20 | 1,704.20 |0.15%| 22,500.00 | 1,125,000.00 |
|27| 12,322,474.76 | -   |0.00%| -   | 24,352.47 |2.12%| 1,000,000.00 |8.12%| 1,623.05 | 3,327.25 |0.29%| 22,500.00 | 1,147,500.00 |
|28| 12,938,598.50 | -   |0.00%| -   | 24,352.47 |2.08%| 1,000,000.00 |7.73%| 1,545.76 | 4,873.02 |0.42%| 22,500.00 | 1,170,000.00 |
|29| 13,585,528.42 | -   |0.00%| -   | 24,352.47 |2.04%| 1,000,000.00 |7.36%| 1,472.15 | 6,345.17 |0.53%| 22,500.00 | 1,192,500.00 |
|30| 14,264,804.85 | -   |0.00%| -   | 24,352.47 |2.00%| 1,000,000.00 |7.01%| 1,402.05 | 7,747.22 |0.64%| 22,500.00 | 1,215,000.00 |
|31| 14,978,045.09 | -   |0.00%| -   | 24,352.47 |1.97%| 1,000,000.00 |6.68%| 1,335.29 | 9,082.51 |0.73%| 22,500.00 | 1,237,500.00 |
|32| 15,726,947.34 | -   |0.00%| -   | 24,352.47 |1.93%| 1,000,000.00 |6.36%| 1,271.70 | 10,354.21 |0.82%| 22,500.00 | 1,260,000.00 |
|33| 16,513,294.71 | -   |0.00%| -   | 24,352.47 |1.90%| 1,000,000.00 |6.06%| 1,211.15 | 11,565.36 |0.90%| 22,500.00 | 1,282,500.00 |
|34| 17,338,959.45 | -   |0.00%| -   | 24,352.47 |1.87%| 1,000,000.00 |5.77%| 1,153.47 | 12,718.83 |0.97%| 22,500.00 | 1,305,000.00 |
|35| 18,205,907.42 | -   |0.00%| -   | 24,352.47 |1.83%| -   |0.00%| -   | 12,718.83 |0.96%| 22,500.00 | 1,327,500.00 |
|36| 19,116,202.79 | -   |0.00%| -   | 24,352.47 |1.80%| -   |0.00%| -   | 12,718.83 |0.94%| 22,500.00 | 1,350,000.00 |

#### Early Adoption Profit Share

|month|minting fees|IR fees|total fees [right axis]|per period claim a|per period claim b|total claim a|total claim b|
|:---|:---|:---|:---|:---|:---|:---|:---|
|1| 1,562.50 | 124.15 | 1,686.65 | -   | -   | -   | -   |
|2| 367.19 | 152.08 | 519.27 | -   | -   | -   | -   |
|3| 449.80 | 186.30 | 636.11 | 25.12 | -   | 25.12 | -   |
|4| 551.01 | 228.22 | 779.23 | 41.92 | -   | 67.04 | -   |
|5| 674.99 | 279.57 | 954.56 | 56.15 | -   | 123.19 | -   |
|6| 826.86 | 342.47 | 1,169.33 | 69.88 | -   | 193.07 | -   |
|7| 1,012.90 | 419.53 | 1,432.43 | 84.14 | -   | 277.21 | -   |
|8| 1,240.81 | 513.92 | 1,754.73 | 99.61 | -   | 376.82 | -   |
|9| 1,519.99 | 629.55 | 2,149.54 | 116.84 | -   | 493.66 | -   |
|10| 1,861.99 | 771.20 | 2,633.19 | 136.35 | -   | 630.00 | -   |
|11| 2,280.93 | 944.72 | 3,225.65 | 158.69 | -   | 788.70 | -   |
|12| 2,794.14 | 1,157.28 | 3,951.43 | 178.20 | -   | 966.89 | -   |
|13| 3,422.83 | 1,417.67 | 4,840.50 | 201.50 | -   | 1,168.40 | -   |
|14| 4,192.96 | 1,736.65 | 5,929.61 | 229.21 | -   | 1,397.60 | -   |
|15| 5,136.38 | 2,127.39 | 7,263.77 | 262.06 | -   | 1,659.66 | -   |
|16| 6,292.06 | 2,606.06 | 8,898.12 | 300.96 | -   | 1,960.62 | -   |
|17| 7,707.78 | 3,192.42 | 10,900.20 | 346.99 | -   | 2,307.61 | -   |
|18| 9,442.03 | 3,910.71 | 13,352.74 | 401.45 | -   | 2,709.06 | -   |
|19| 11,566.48 | 4,790.62 | 16,357.11 | 465.89 | -   | 3,174.95 | -   |
|20| 14,168.94 | 5,868.51 | 20,037.46 | 542.18 | -   | 3,717.13 | -   |
|21| 17,356.96 | 7,188.93 | 24,545.89 | 632.54 | -   | 4,349.67 | -   |
|22| 21,262.27 | 8,806.44 | 30,068.71 | 739.64 | -   | 5,089.32 | -   |
|23| 26,046.28 | 10,787.89 | 36,834.17 | 866.67 | -   | 5,955.99 | -   |
|24| 31,906.70 | 13,215.16 | 45,121.86 | 1,017.43 | -   | 6,973.42 | -   |
|25| 9,979.33 | 13,875.92 | 23,855.25 | 526.92 | -   | 7,500.34 | -   |
|26| 10,478.29 | 14,569.72 | 25,048.01 | 542.21 | 37.94 | 8,042.55 | 37.94 |
|27| 11,002.21 | 15,298.20 | 26,300.41 | 558.15 | 76.26 | 8,600.70 | 114.20 |
|28| 11,552.32 | 16,063.11 | 27,615.43 | 574.79 | 115.02 | 9,175.49 | 229.22 |
|29| 12,129.94 | 16,866.27 | 28,996.20 | 592.14 | 154.29 | 9,767.63 | 383.51 |
|30| 12,736.43 | 17,709.58 | 30,446.01 | 610.24 | 194.13 | 10,377.87 | 577.64 |
|31| 13,373.25 | 18,595.06 | 31,968.31 | 629.10 | 234.63 | 11,006.97 | 812.27 |
|32| 14,041.92 | 19,524.81 | 33,566.73 | 648.76 | 275.84 | 11,655.72 | 1,088.11 |
|33| 14,744.01 | 20,501.05 | 35,245.07 | 669.24 | 317.83 | 12,324.97 | 1,405.94 |
|34| 15,481.21 | 21,526.11 | 37,007.32 | 690.59 | 360.68 | 13,015.56 | 1,766.62 |
|35| 16,255.27 | 22,602.41 | 38,857.68 | 712.83 | 372.30 | 13,728.38 | 2,138.92 |
|36| 17,068.04 | 23,732.53 | 40,800.57 | 736.00 | 384.40 | 14,464.38 | 2,523.32 |
