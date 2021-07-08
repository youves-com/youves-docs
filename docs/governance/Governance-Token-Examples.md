---
title: Governance Token Examples
---
import useBaseUrl from "@docusaurus/useBaseUrl";


## Examples Early Adoption
The geometrically decaying avaiability of governance tokens combined with a potential growth rate of minted amounts makes early addoption of the platform particularly rewarding.

<img alt="YOU Token Availability Aggregated" src={useBaseUrl("/img/you_token_availability_aggregated.svg")} />

<img alt="YOU Token Availability Per Week" src={useBaseUrl("/img/you_token_availability_per_week.svg")} />


### Early Adoption YOU Token Claims

1. We start with the following assumptions:
    - We do all calculations in monthly periods, we ignore the platform's intra-month calculations and changes in values.
    - Each month is 30.33 days in order to not have to accound for different number of days per month and to have a 364 day (=52 weeks) year. This simplifies the calculations without creating material differences.
    - The minted amount on the platform starts at uUSD 200,000 and grows for 20% per month until the end of month 36. 
    - Minter a mints uUSD 20,000 for 9 months from month 3 until month 11 and claims his share of YOU governance tokens.
    - Minter b mints uUSD 1,000,000, an amount 50 times higher than minter a, for 9 months, from month 26 until month 34 and claims his share of YOU governance tokens.
2. The governance tokens available for claim per second half after 104 weeks (24 months). So a given share, say 5%, of the overall minted amount will result in only half of the claimable YOU tokens.
3. The growth rate in the minted amounts, and also the decrease in YOU tokens available for claim, result in a remarkably smaller stake of YOU tokens for minter b, despite the 50 times higher capital investment.

Given the above assumptions on growth on the platform, the required amount of minted uUSDs to be able to claim 1 YOU token is increasing exponentially.   
<img alt="Required Minted Amounts" src={useBaseUrl("/img/early_adoption_required_minted.svg")} />

<img alt="Required Minted Amounts Log Scale" src={useBaseUrl("/img/early_adoption_required_minted_log.svg")} />

Minter b is starting to mint much later than minter a, however, the minted amount is significantly higher.

<img alt="Minted Amounts" src={useBaseUrl("/img/early_adoption_minted_amounts.svg")} />

Minter a ends up with a significantly higher amount of YOU tokens.

<img alt="Aggregated YOU Tokens Owned" src={useBaseUrl("/img/early_adoption_you_tokens_owned.svg")} />

IN percentage of the total amount of YOU tokens available at the time, the picture is even more in favour of minter a.

<img alt="Aggregated YOU Tokens %age Owned" src={useBaseUrl("/img/early_adoption_owned_percentage_you.svg")} />



### Early Adoption Profit Share

1. We start with the following assumptions:
    - We continue on the same example, so the assumptions from the YOU token claims example above are still valid.
    - There is a churn of 1% per month in the minted amounts, leading to additional minting fees on the churned amounts.
    - The annual interest rate difference is 1.50%, per month difference is roughly 0.12%.
    - There is no activation of the stability mechanism during the 36 months period.
2. As in the earlier example above, minter a's early participation in minting leads to a relatively high amount of YOU tokens in its posession early on. 
3. As a consequence, minter a can benefit from a relatively high ongoing participation in the profit share of the platform through the stability mechanism.
4. Minter b, despite its high minting amount never manages to catch up with minter a.

When only looking at the profit claims, it can be seen how minter a is significantly ahead of minter b, both on a total basis and also on a per period basis.

<img alt="Platform Fees" src={useBaseUrl("/img/early_adoption_platform_fees_per_month.svg")} />

<img alt="Profit Claims Per Month" src={useBaseUrl("/img/early_adoption_profit_claims_per_month.svg")} />

<img alt="Profit Claims Aggregated" src={useBaseUrl("/img/early_adoption_profit_claims_aggregated.svg")} />



### One Year Profit Share Values

1. We start with the following assumptions:
    - We continue on the same example, but we extend the timeline out to 48 months using the same parameters as before.
    - As a consequence the minted amounts grow up to 1.05bn in month 48.
2. Model choice:
    - All theoretical cash flow valuation examples are heavily dependent on the assumptions, but some less so than others.
    - A discounted cash flow model would be particularly sensitive to even small changes in growth parameters.
    - We look at the simple sum of cash flows over one year, ignoring time value of money or discount rates.   
3. Given these assumptions, we can calculate the following values: 
    - A projected level of fees per month. 
    - A projected level of fees per month per YOU token.
    - In each month the sum of the current and the 11 consecutive projected levels of fees per month per YOU token .
4. The latter can serve as a rough indication of how a fundamental value of a YOU token might be constructed.   
5. These assumptions contain a lot of guess work. However, one of the crucial points is that given most reasonable assumptions of input parameters and using a discounted cash flow framework, the value of a YOU token is not zero.

<img alt="Monthly Fees" src={useBaseUrl("/img/early_adoption_monthly_fees_per_you.svg")} />

<img alt="Monthly Fees per YOU" src={useBaseUrl("/img/early_adoption_12_month_fees_per_you.svg")} />

<img alt="Profit Claims" src={useBaseUrl("/img/early_adoption_12_month_fees_owned_you.svg")} />


## Data Tables

### Early Adoption YOU Token Claims

|month|total minted|minted amount a|minted% a|#YOU claim a|total number of YOU owned by minter a|total YOU% a|minted amount b|minted% user b|#YOU claim b|total number of YOU owned by minter b|total YOU% b|YOU for claim|total YOU|
|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|
|1| 200,000.00 | -   |0.00%| -   | -   |0.00%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 195,000.00 |
|2| 240,000.00 | -   |0.00%| -   | -   |0.00%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 390,000.00 |
|3| 288,000.00 | 20,000.00 |6.94%| 12,037.04 | 12,037.04 |2.06%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 585,000.00 |
|4| 345,600.00 | 20,000.00 |5.79%| 10,030.86 | 22,067.90 |2.83%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 780,000.00 |
|5| 414,720.00 | 20,000.00 |4.82%| 8,359.05 | 30,426.95 |3.12%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 975,000.00 |
|6| 497,664.00 | 20,000.00 |4.02%| 6,965.88 | 37,392.83 |3.20%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 1,170,000.00 |
|7| 597,196.80 | 20,000.00 |3.35%| 5,804.90 | 43,197.73 |3.16%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 1,365,000.00 |
|8| 716,636.16 | 20,000.00 |2.79%| 4,837.42 | 48,035.15 |3.08%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 1,560,000.00 |
|9| 859,963.39 | 20,000.00 |2.33%| 4,031.18 | 52,066.33 |2.97%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 1,755,000.00 |
|10| 1,031,956.07 | 20,000.00 |1.94%| 3,359.32 | 55,425.64 |2.84%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 1,950,000.00 |
|11| 1,238,347.28 | 20,000.00 |1.62%| 2,799.43 | 58,225.07 |2.71%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 2,145,000.00 |
|12| 1,486,016.74 | -   |0.00%| -   | 58,225.07 |2.49%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 2,340,000.00 |
|13| 1,783,220.09 | -   |0.00%| -   | 58,225.07 |2.30%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 2,535,000.00 |
|14| 2,139,864.11 | -   |0.00%| -   | 58,225.07 |2.13%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 2,730,000.00 |
|15| 2,567,836.93 | -   |0.00%| -   | 58,225.07 |1.99%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 2,925,000.00 |
|16| 3,081,404.31 | -   |0.00%| -   | 58,225.07 |1.87%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 3,120,000.00 |
|17| 3,697,685.18 | -   |0.00%| -   | 58,225.07 |1.76%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 3,315,000.00 |
|18| 4,437,222.21 | -   |0.00%| -   | 58,225.07 |1.66%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 3,510,000.00 |
|19| 5,324,666.66 | -   |0.00%| -   | 58,225.07 |1.57%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 3,705,000.00 |
|20| 6,389,599.99 | -   |0.00%| -   | 58,225.07 |1.49%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 3,900,000.00 |
|21| 7,667,519.98 | -   |0.00%| -   | 58,225.07 |1.42%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 4,095,000.00 |
|22| 9,201,023.98 | -   |0.00%| -   | 58,225.07 |1.36%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 4,290,000.00 |
|23| 11,041,228.78 | -   |0.00%| -   | 58,225.07 |1.30%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 4,485,000.00 |
|24| 13,249,474.53 | -   |0.00%| -   | 58,225.07 |1.24%| -   |0.00%| -   | -   |0.00%| 195,000.00 | 4,680,000.00 |
|25| 15,899,369.44 | -   |0.00%| -   | 58,225.07 |1.22%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 4,777,500.00 |
|26| 19,079,243.33 | -   |0.00%| -   | 58,225.07 |1.19%| 1,000,000.00 |5.24%| 4,542.46 | 4,542.46 |0.09%| 97,500.00 | 4,875,000.00 |
|27| 22,895,091.99 | -   |0.00%| -   | 58,225.07 |1.17%| 1,000,000.00 |4.37%| 3,785.38 | 8,327.84 |0.17%| 97,500.00 | 4,972,500.00 |
|28| 27,474,110.39 | -   |0.00%| -   | 58,225.07 |1.15%| 1,000,000.00 |3.64%| 3,154.48 | 11,482.33 |0.23%| 97,500.00 | 5,070,000.00 |
|29| 32,968,932.47 | -   |0.00%| -   | 58,225.07 |1.13%| 1,000,000.00 |3.03%| 2,628.74 | 14,111.06 |0.27%| 97,500.00 | 5,167,500.00 |
|30| 39,562,718.97 | -   |0.00%| -   | 58,225.07 |1.11%| 1,000,000.00 |2.53%| 2,190.61 | 16,301.68 |0.31%| 97,500.00 | 5,265,000.00 |
|31| 47,475,262.76 | -   |0.00%| -   | 58,225.07 |1.09%| 1,000,000.00 |2.11%| 1,825.51 | 18,127.19 |0.34%| 97,500.00 | 5,362,500.00 |
|32| 56,970,315.31 | -   |0.00%| -   | 58,225.07 |1.07%| 1,000,000.00 |1.76%| 1,521.26 | 19,648.45 |0.36%| 97,500.00 | 5,460,000.00 |
|33| 68,364,378.37 | -   |0.00%| -   | 58,225.07 |1.05%| 1,000,000.00 |1.46%| 1,267.72 | 20,916.17 |0.38%| 97,500.00 | 5,557,500.00 |
|34| 82,037,254.05 | -   |0.00%| -   | 58,225.07 |1.03%| 1,000,000.00 |1.22%| 1,056.43 | 21,972.60 |0.39%| 97,500.00 | 5,655,000.00 |
|35| 98,444,704.86 | -   |0.00%| -   | 58,225.07 |1.01%| -   |0.00%| -   | 21,972.60 |0.38%| 97,500.00 | 5,752,500.00 |
|36| 118,133,645.83 | -   |0.00%| -   | 58,225.07 |1.00%| -   |0.00%| -   | 21,972.60 |0.38%| 97,500.00 | 5,850,000.00 |

### Early Adoption Profit Share

|month|per month minting fees|per month interest rate fees|per month total fees|per month claim a|per month claim b|aggregate profit claim a|aggregate profit claim b|
|:---|:---|:---|:---|:---|:---|:---|:---|
|1| 3,125.00 | 248.30 | 3,373.30 | -   | -   | -   | -   |
|2| 656.25 | 297.96 | 954.21 | -   | -   | -   | -   |
|3| 787.50 | 357.55 | 1,145.05 | 23.56 | -   | 23.56 | -   |
|4| 945.00 | 429.06 | 1,374.06 | 38.88 | -   | 62.44 | -   |
|5| 1,134.00 | 514.87 | 1,648.87 | 51.46 | -   | 113.89 | -   |
|6| 1,360.80 | 617.84 | 1,978.64 | 63.24 | -   | 177.13 | -   |
|7| 1,632.96 | 741.41 | 2,374.37 | 75.14 | -   | 252.27 | -   |
|8| 1,959.55 | 889.69 | 2,849.25 | 87.73 | -   | 340.00 | -   |
|9| 2,351.46 | 1,067.63 | 3,419.10 | 101.44 | -   | 441.44 | -   |
|10| 2,821.75 | 1,281.16 | 4,102.92 | 116.62 | -   | 558.06 | -   |
|11| 3,386.11 | 1,537.39 | 4,923.50 | 133.65 | -   | 691.70 | -   |
|12| 4,063.33 | 1,844.87 | 5,908.20 | 147.01 | -   | 838.72 | -   |
|13| 4,875.99 | 2,213.85 | 7,089.84 | 162.84 | -   | 1,001.56 | -   |
|14| 5,851.19 | 2,656.62 | 8,507.81 | 181.45 | -   | 1,183.01 | -   |
|15| 7,021.43 | 3,187.94 | 10,209.37 | 203.23 | -   | 1,386.24 | -   |
|16| 8,425.71 | 3,825.53 | 12,251.24 | 228.63 | -   | 1,614.87 | -   |
|17| 10,110.86 | 4,590.63 | 14,701.49 | 258.22 | -   | 1,873.09 | -   |
|18| 12,133.03 | 5,508.76 | 17,641.79 | 292.65 | -   | 2,165.74 | -   |
|19| 14,559.64 | 6,610.51 | 21,170.14 | 332.69 | -   | 2,498.43 | -   |
|20| 17,471.56 | 7,932.61 | 25,404.17 | 379.27 | -   | 2,877.70 | -   |
|21| 20,965.87 | 9,519.13 | 30,485.01 | 433.45 | -   | 3,311.16 | -   |
|22| 25,159.05 | 11,422.96 | 36,582.01 | 496.50 | -   | 3,807.66 | -   |
|23| 30,190.86 | 13,707.55 | 43,898.41 | 569.90 | -   | 4,377.55 | -   |
|24| 36,229.03 | 16,449.06 | 52,678.09 | 655.38 | -   | 5,032.94 | -   |
|25| 43,474.84 | 19,738.87 | 63,213.71 | 770.41 | -   | 5,803.34 | -   |
|26| 52,169.81 | 23,686.65 | 75,856.45 | 906.00 | 70.68 | 6,709.34 | 70.68 |
|27| 62,603.77 | 28,423.98 | 91,027.74 | 1,065.88 | 152.45 | 7,775.23 | 223.13 |
|28| 75,124.52 | 34,108.77 | 109,233.29 | 1,254.46 | 247.39 | 9,029.69 | 470.52 |
|29| 90,149.42 | 40,930.52 | 131,079.95 | 1,476.95 | 357.94 | 10,506.64 | 828.46 |
|30| 108,179.31 | 49,116.63 | 157,295.94 | 1,739.52 | 487.03 | 12,246.15 | 1,315.49 |
|31| 129,815.17 | 58,939.96 | 188,755.13 | 2,049.47 | 638.06 | 14,295.62 | 1,953.55 |
|32| 155,778.21 | 70,727.95 | 226,506.15 | 2,415.45 | 815.11 | 16,711.07 | 2,768.66 |
|33| 186,933.85 | 84,873.54 | 271,807.38 | 2,847.68 | 1,022.97 | 19,558.75 | 3,791.63 |
|34| 224,320.62 | 101,848.24 | 326,168.86 | 3,358.30 | 1,267.33 | 22,917.06 | 5,058.97 |
|35| 269,184.74 | 122,217.89 | 391,402.63 | 3,961.66 | 1,495.03 | 26,878.72 | 6,553.99 |
|36| 323,021.69 | 146,661.47 | 469,683.16 | 4,674.76 | 1,764.13 | 31,553.48 | 8,318.12 |
