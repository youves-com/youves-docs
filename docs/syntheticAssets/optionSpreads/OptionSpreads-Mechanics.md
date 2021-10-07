---
title: Option Spread Mechanics
---


In Short
1-2 weeks, 5x leveraged structure on the tez/USD price with a limited payoff. 
Structure
1.	This is a template for a structure with a 5x leveraged payoff on the tez/USD exchange rate.
2.	The collateral and also the payoff are in uUSD. For all calculations the explicit assumption is that 1 uUSD = 1 USD.
3.	Each spread is set up as an NFT with the following fixed terms:
a.	The auction lasts for 24 hours.
b.	The lifespan is between 168 hours (7 days) and 335 hours and 59 minutes.
The maturity time is 12:00 UTC on the Wednesday which is at least 168 hours from the end of the auction. 
c.	The notional is 250 uUSD. 
d.	The structure max payoff is uUSD 500.
e.	The underlying is the tez/USD exchange rate (the number of USD per 1 tez).
f.	The leverage is 5x.
g.	The fee is uUSD 1.25 (0.5% of notional) for each the buyer and the seller.
4.	The seller initiates the auction by defining a minimum bid price and by posting uUSD 500 (max payoff) plus fee to the smart contract.
5.	Any willing buyer willing can place a bid and lock the respective amount of uUSD. Previous bids receive back their locked uUSD.
6.	At the end of the auction, the winning buyer has locked the winning bid plus fee in uUSD and the seller receives back uUSD 500 minus winning bid.
7.	At that moment the initial tez/USD exchange rate is observed (initial observation).
8.	At the end of the lifespan of the leveraged option spread (the coming or the next Wednesday at 12:00) the tez/USD rate is observed again (final observation).
9.	The payoff of the structure will be 
MAX(0, MIN(max payoff, notional * (1 + 5 * (final_observation / initial_observation - 1)))).

## Terms

### Option Spread

|Term|Details|
|:---|:---|
|Fees| For buyers and sellers of options against the liquidity pool, there is a fee of `[3.125%]` of the price, half of which go to the pool and the other half goes to the platform as revenues.|
|Epoch | Each week a new epoch starts. |
|Underlying| BTC/USD|
|Underlying Observation|At each point in time the median of the values of the underlying price observed on  |
|Initial Observation| For each epoch the initial observation is on  |
|Final Observation|For each epoch the final observation is the arithmetic average of the 7 observations every 5 minutes, from and including 11:30 UTC to and including 12:00 UTC|
|Maturity Datetime|On the Wednesday at the end of the option epoch at 12:00 UTC|
|Leverage|The leverage is `500%`.|
|Notional|uUSD 250, this is the unit size of the option spreads.|
|Maximum Payoff| `2 * Notional` |
|Performance|`(Final Observation / Initial Observation) - 1`|
|Payoff Long Option| `MAX(0, MIN(Maximum Payoff, Notional * (1 + Leverage * Performance)))` The buyer of the long option spread will receive the payoff and the seller will pay it. The maximum theoretically possible downside for both the buyer and the seller have been previously locked as collateral.|
|Payoff Short Option| `Maximum Payoff - Payoff Long Option` The buyer of the short option spread will receive the payoff and the seller will pay it. The maximum theoretically possible downside for both the buyer and the seller have been previously locked as collateral.|
|Buy and Sell Window|The option spread of epoch `n+1` can be bought form - or sold to the liquidity pool during the lifetime of option spread `n`, before the epoch `n+1` has its initial observation.|
|||
|||

### Liquidity Pool

|Term|Details|
|:---|:---|
|Lock In | Any uUSD which are  |
|Total Capital| the amount of uUSD which is locked into the pool |
|Fee Income|The liquidity pool will earn fees from trading the option spreads.|
|Market Risk|The liquidity pool will gain or lose uUSD, depending on the performance of the option spreads it traded against users. On average the pool will have an edge, but it may also incurr significant losses.   |
|YOU Incentive| The liquidity pool will receive YOU tokens based on the fee income of the platform c|

### Automated Market Maker (AMM)



## Option Ticker Construction

The available option spread underlyings can be found [here](/syntheticAssets/optionSpreads/Instances-of-OptionSpreads).

An option spread on tez/USD with maturity date 2021-10-13, and strike (initial observation) 5.5052 would have the following ticker:
`osXTZUSD_Y21E41X5.5052`

The postfix is constructed as follows.

|Abreviation|Meaning|Description|Example|
|:---|:---|:---|:---|
| Y | Year | the calendar year of the expiry date mod 100.| 21 for 2021 |
| E | Epoch | The epoch number. Each year it starts at `01` on the first Wednesday of the year. | 41 |
| X | Strike | The initial observation of the option spread at the start of the lifetime. | 47,925.49 |

### Epoch

|Year|Epoch #|Maturity Date|
|:---|:---|:---|
|21|40|2021-10-06|
|21|41|2021-10-13|
|21|42|2021-10-20|
|21|43|2021-10-27|
|21|44|2021-11-03|
|21|45|2021-11-10|
|21|46|2021-11-17|
|21|47|2021-11-24|
|21|48|2021-12-01|
|21|49|2021-12-08|
|21|50|2021-12-15|
|21|51|2021-12-22|
|21|52|2021-12-29|
|22|01|2022-01-05|
|22|02|2022-01-12|
|22|03|2022-01-19|
|22|04|2022-01-26|
|22|05|2022-02-02|
|22|06|2022-02-09|
|22|07|2022-02-16|
|22|08|2022-02-23|
|22|09|2022-03-02|
|22|10|2022-03-09|
|22|11|2022-03-16|
|22|12|2022-03-23|
|22|13|2022-03-30|
|22|14|2022-04-06|
|22|15|2022-04-13|
|22|16|2022-04-20|
|22|17|2022-04-27|
|22|18|2022-05-04|
|22|19|2022-05-11|
|22|20|2022-05-18|
|22|21|2022-05-25|
|22|22|2022-06-01|
|22|23|2022-06-08|
|22|24|2022-06-15|
|22|25|2022-06-22|
|22|26|2022-06-29|
|22|27|2022-07-06|
|22|28|2022-07-13|
|22|29|2022-07-20|
|22|30|2022-07-27|
|22|31|2022-08-03|
|22|32|2022-08-10|
|22|33|2022-08-17|
|22|34|2022-08-24|
|22|35|2022-08-31|
|22|36|2022-09-07|
|22|37|2022-09-14|
|22|38|2022-09-21|
|22|39|2022-09-28|
|22|40|2022-10-05|
|22|41|2022-10-12|
|22|42|2022-10-19|
|22|43|2022-10-26|
|22|44|2022-11-02|
|22|45|2022-11-09|
|22|46|2022-11-16|
|22|47|2022-11-23|
|22|48|2022-11-30|
|22|49|2022-12-07|
|22|50|2022-12-14|
|22|51|2022-12-21|
|22|52|2022-12-28|
|23|01|2023-01-04|
|23|02|2023-01-11|
|23|03|2023-01-18|
|23|04|2023-01-25|
|23|05|2023-02-01|
|23|06|2023-02-08|
|23|07|2023-02-15|
|23|08|2023-02-22|
|23|09|2023-03-01|
|23|10|2023-03-08|
|23|11|2023-03-15|
|23|12|2023-03-22|
|23|13|2023-03-29|
|23|14|2023-04-05|
|23|15|2023-04-12|
|23|16|2023-04-19|
|23|17|2023-04-26|
|23|18|2023-05-03|
|23|19|2023-05-10|
|23|20|2023-05-17|
|23|21|2023-05-24|
|23|22|2023-05-31|
|23|23|2023-06-07|
|23|24|2023-06-14|
|23|25|2023-06-21|
|23|26|2023-06-28|
|23|27|2023-07-05|
|23|28|2023-07-12|
|23|29|2023-07-19|
|23|30|2023-07-26|
|23|31|2023-08-02|
|23|32|2023-08-09|
|23|33|2023-08-16|
|23|34|2023-08-23|
|23|35|2023-08-30|
|23|36|2023-09-06|
|23|37|2023-09-13|
|23|38|2023-09-20|
|23|39|2023-09-27|
|23|40|2023-10-04|
|23|41|2023-10-11|
|23|42|2023-10-18|
|23|43|2023-10-25|
|23|44|2023-11-01|
|23|45|2023-11-08|
|23|46|2023-11-15|
|23|47|2023-11-22|
|23|48|2023-11-29|
|23|49|2023-12-06|
|23|50|2023-12-13|
|23|51|2023-12-20|
|23|52|2023-12-27|
|24|01|2024-01-03|
|24|02|2024-01-10|
|24|03|2024-01-17|
|24|04|2024-01-24|
|24|05|2024-01-31|
|24|06|2024-02-07|
|24|07|2024-02-14|
|24|08|2024-02-21|
|24|09|2024-02-28|
|24|10|2024-03-06|
|24|11|2024-03-13|
|24|12|2024-03-20|
|24|13|2024-03-27|
|24|14|2024-04-03|
|24|15|2024-04-10|
|24|16|2024-04-17|
|24|17|2024-04-24|
|24|18|2024-05-01|
|24|19|2024-05-08|
|24|20|2024-05-15|
|24|21|2024-05-22|
|24|22|2024-05-29|
|24|23|2024-06-05|
|24|24|2024-06-12|
|24|25|2024-06-19|
|24|26|2024-06-26|
|24|27|2024-07-03|
|24|28|2024-07-10|
|24|29|2024-07-17|
|24|30|2024-07-24|
|24|31|2024-07-31|
|24|32|2024-08-07|
|24|33|2024-08-14|
|24|34|2024-08-21|
|24|35|2024-08-28|
|24|36|2024-09-04|
|24|37|2024-09-11|
|24|38|2024-09-18|
|24|39|2024-09-25|
