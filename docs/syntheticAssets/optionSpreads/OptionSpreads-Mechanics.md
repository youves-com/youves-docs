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
MAX(0, MIN(max payoff, notional * (1 + 5 * (final_observation / initial_observation) - 1))).

## Terms

### Payoff



## Liquidity Pool

The liquidity pool is sourced by users who are looking for a yield bearing opportunity to stake their uUSD. 

## Option Ticker Construction

The available option spread underlyings can be found [here](/syntheticAssets/optionSpreads/Instances-of-OptionSpreads).

An option spread on BTC/USD with start date 2021-09-29, 5 times leveraged, 1 week tenor and strike (initial observation) 5.867 would have the following ticker:
`osBTCUSD_M210929L5T07X5.867`

The postfix is constructed as follows.

|Abreviation|Meaning|Description|Example|
|:---|:---|:---|:---|
| M | maturity datetime | The maturity date in format yymmddhhmm.|2109291200 for 29 September 2021 12:00 UTC|
| L | leverage | The leverage applied to the option spread. | 5 |
| T | tenor | The tenor of the option from start datetime to marturity datetime in days. | 7 |
| X | strike | The initial observation of the option spread at the start of the lifetime. | 5.867 |