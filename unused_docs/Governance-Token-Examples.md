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
2. The governance tokens available for claim per second half after 52 weeks (364 days, almost a year). So a given share, say 5%, of the overall minted amount will result in only half of the claimable YOU tokens.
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



### Early Adoption Staking Rewards

1. We start with the following assumptions:
    - We continue on the same example, so the assumptions from the YOU token claims example above are still valid.
    - There is a churn of 1% per month in the minted amounts, leading to additional minting fees on the churned amounts.
    - The annual interest rate difference is 1.50%, per month difference is roughly 0.12%.
    - There is no activation of the stability mechanism during the 36 months period.
2. As in the earlier example above, minter a's early participation in minting leads to a relatively high amount of YOU tokens in its posession early on. 
3. As a consequence, minter a can benefit from a relatively high ongoing participation in the staking rewards of the platform through the staking pool.
4. Minter b, despite its high minting amount never manages to catch up with minter a.

When only looking at the staking rewards, it can be seen how minter a is significantly ahead of minter b, both on a total basis and also on a per period basis.

<img alt="Platform Fees" src={useBaseUrl("/img/early_adoption_platform_fees_per_month.svg")} />

--<img alt="Staking Rewards Per Month" src={useBaseUrl("/img/early_adoption_profit_claims_per_month.svg")} />
<img alt="Staking Rewards Per Month" src={useBaseUrl("/img/early_adoption_profit_claims_per_month.svg")} />

--<img alt="Staking Rewards Aggregated" src={useBaseUrl("/img/early_adoption_profit_claims_aggregated.svg")} />
<img alt="Staking Rewards Aggregated" src={useBaseUrl("/img/early_adoption_profit_claims_aggregated.svg")} />



### One Year Staking Rewards Values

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

--<img alt="Monthly Fees" src={useBaseUrl("/img/early_adoption_monthly_fees_per_you.svg")} />
<img alt="Monthly Fees" src={useBaseUrl("/img/early_adoption_monthly_fees_per_you.svg")} />

--<img alt="Monthly Fees per YOU" src={useBaseUrl("/img/early_adoption_12_month_fees_per_you.svg")} />
<img alt="Monthly Fees per YOU" src={useBaseUrl("/img/early_adoption_12_month_fees_per_you.svg")} />

--<img alt="Staking Rewards" src={useBaseUrl("/img/early_adoption_12_month_fees_owned_you.svg")} />
<img alt="Staking Rewards" src={useBaseUrl("/img/early_adoption_12_month_staking_per_you.svg")} />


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
|13| 1,783,220.09 | -   |0.00%| -   | 58,225.07 |2.39%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 2,437,500.00 |
|14| 2,139,864.11 | -   |0.00%| -   | 58,225.07 |2.30%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 2,535,000.00 |
|15| 2,567,836.93 | -   |0.00%| -   | 58,225.07 |2.21%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 2,632,500.00 |
|16| 3,081,404.31 | -   |0.00%| -   | 58,225.07 |2.13%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 2,730,000.00 |
|17| 3,697,685.18 | -   |0.00%| -   | 58,225.07 |2.06%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 2,827,500.00 |
|18| 4,437,222.21 | -   |0.00%| -   | 58,225.07 |1.99%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 2,925,000.00 |
|19| 5,324,666.66 | -   |0.00%| -   | 58,225.07 |1.93%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 3,022,500.00 |
|20| 6,389,599.99 | -   |0.00%| -   | 58,225.07 |1.87%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 3,120,000.00 |
|21| 7,667,519.98 | -   |0.00%| -   | 58,225.07 |1.81%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 3,217,500.00 |
|22| 9,201,023.98 | -   |0.00%| -   | 58,225.07 |1.76%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 3,315,000.00 |
|23| 11,041,228.78 | -   |0.00%| -   | 58,225.07 |1.71%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 3,412,500.00 |
|24| 13,249,474.53 | -   |0.00%| -   | 58,225.07 |1.66%| -   |0.00%| -   | -   |0.00%| 97,500.00 | 3,510,000.00 |
|25| 15,899,369.44 | -   |0.00%| -   | 58,225.07 |1.64%| -   |0.00%| -   | -   |0.00%| 48,750.00 | 3,558,750.00 |
|26| 19,079,243.33 | -   |0.00%| -   | 58,225.07 |1.61%| 1,000,000.00 |5.24%| 2,271.23 | 2,271.23 |0.06%| 48,750.00 | 3,607,500.00 |
|27| 22,895,091.99 | -   |0.00%| -   | 58,225.07 |1.59%| 1,000,000.00 |4.37%| 1,892.69 | 4,163.92 |0.11%| 48,750.00 | 3,656,250.00 |
|28| 27,474,110.39 | -   |0.00%| -   | 58,225.07 |1.57%| 1,000,000.00 |3.64%| 1,577.24 | 5,741.16 |0.15%| 48,750.00 | 3,705,000.00 |
|29| 32,968,932.47 | -   |0.00%| -   | 58,225.07 |1.55%| 1,000,000.00 |3.03%| 1,314.37 | 7,055.53 |0.19%| 48,750.00 | 3,753,750.00 |
|30| 39,562,718.97 | -   |0.00%| -   | 58,225.07 |1.53%| 1,000,000.00 |2.53%| 1,095.31 | 8,150.84 |0.21%| 48,750.00 | 3,802,500.00 |
|31| 47,475,262.76 | -   |0.00%| -   | 58,225.07 |1.51%| 1,000,000.00 |2.11%| 912.76 | 9,063.59 |0.24%| 48,750.00 | 3,851,250.00 |
|32| 56,970,315.31 | -   |0.00%| -   | 58,225.07 |1.49%| 1,000,000.00 |1.76%| 760.63 | 9,824.22 |0.25%| 48,750.00 | 3,900,000.00 |
|33| 68,364,378.37 | -   |0.00%| -   | 58,225.07 |1.47%| 1,000,000.00 |1.46%| 633.86 | 10,458.08 |0.26%| 48,750.00 | 3,948,750.00 |
|34| 82,037,254.05 | -   |0.00%| -   | 58,225.07 |1.46%| 1,000,000.00 |1.22%| 528.22 | 10,986.30 |0.27%| 48,750.00 | 3,997,500.00 |
|35| 98,444,704.86 | -   |0.00%| -   | 58,225.07 |1.44%| -   |0.00%| -   | 10,986.30 |0.27%| 48,750.00 | 4,046,250.00 |
|36| 118,133,645.83 | -   |0.00%| -   | 58,225.07 |1.42%| -   |0.00%| -   | 10,986.30 |0.27%| 48,750.00 | 4,095,000.00 |
|…||||||||||||||


### Early Adoption Staking Rewards

|month|per month minting fees|per month interest rate fees|per month total fees|per month claim a|per month claim b|aggregate staking rewards a|aggregate staking rewards b|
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
|13| 4,875.99 | 2,213.85 | 7,089.84 | 169.36 | -   | 1,008.07 | -   |
|14| 5,851.19 | 2,656.62 | 8,507.81 | 195.41 | -   | 1,203.48 | -   |
|15| 7,021.43 | 3,187.94 | 10,209.37 | 225.81 | -   | 1,429.29 | -   |
|16| 8,425.71 | 3,825.53 | 12,251.24 | 261.29 | -   | 1,690.58 | -   |
|17| 10,110.86 | 4,590.63 | 14,701.49 | 302.74 | -   | 1,993.32 | -   |
|18| 12,133.03 | 5,508.76 | 17,641.79 | 351.18 | -   | 2,344.50 | -   |
|19| 14,559.64 | 6,610.51 | 21,170.14 | 407.82 | -   | 2,752.32 | -   |
|20| 17,471.56 | 7,932.61 | 25,404.17 | 474.09 | -   | 3,226.41 | -   |
|21| 20,965.87 | 9,519.13 | 30,485.01 | 551.67 | -   | 3,778.08 | -   |
|22| 25,159.05 | 11,422.96 | 36,582.01 | 642.53 | -   | 4,420.61 | -   |
|23| 30,190.86 | 13,707.55 | 43,898.41 | 749.01 | -   | 5,169.62 | -   |
|24| 36,229.03 | 16,449.06 | 52,678.09 | 873.84 | -   | 6,043.46 | -   |
|25| 43,474.84 | 19,738.87 | 63,213.71 | 1,034.25 | -   | 7,077.70 | -   |
|26| 52,169.81 | 23,686.65 | 75,856.45 | 1,224.32 | 47.76 | 8,302.03 | 47.76 |
|27| 62,603.77 | 28,423.98 | 91,027.74 | 1,449.60 | 103.67 | 9,751.63 | 151.43 |
|28| 75,124.52 | 34,108.77 | 109,233.29 | 1,716.63 | 169.26 | 11,468.26 | 320.69 |
|29| 90,149.42 | 40,930.52 | 131,079.95 | 2,033.20 | 246.38 | 13,501.46 | 567.07 |
|30| 108,179.31 | 49,116.63 | 157,295.94 | 2,408.56 | 337.17 | 15,910.03 | 904.24 |
|31| 129,815.17 | 58,939.96 | 188,755.13 | 2,853.69 | 444.22 | 18,763.72 | 1,348.46 |
|32| 155,778.21 | 70,727.95 | 226,506.15 | 3,381.62 | 570.58 | 22,145.34 | 1,919.03 |
|33| 186,933.85 | 84,873.54 | 271,807.38 | 4,007.85 | 719.87 | 26,153.19 | 2,638.90 |
|34| 224,320.62 | 101,848.24 | 326,168.86 | 4,750.77 | 896.41 | 30,903.97 | 3,535.31 |
|35| 269,184.74 | 122,217.89 | 391,402.63 | 5,632.24 | 1,062.73 | 36,536.20 | 4,598.04 |
|36| 323,021.69 | 146,661.47 | 469,683.16 | 6,678.23 | 1,260.09 | 43,214.43 | 5,858.13 |
|…||||||||
