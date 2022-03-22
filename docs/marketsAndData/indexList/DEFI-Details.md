---
title: DEFI Index Details
---


The DEFI Index aims to reflect the performance of a representative selection of tokens in the decentralised finance space.

It follows the methodology outlined in the [Index Overview](/marketsAndData/indexList/Index-Overview).

## Index Constituents

### Number of Constituents

The Index is currently set up to contain five constituents.

### Selection of Constituents

The current constituents are the following.

| #   | Name | Project                                     | 
| :-- | :--- | :---                                        |
| 1   | AAVE | [AAVE](https://aave.com/)                   |
| 2   | CAKE | [PancakeSwap](https://pancakeswap.finance/) |
| 3   | LINK | [Chainlink](https://chain.link/)            |
| 4   | LUNA | [Terra](https://www.terra.money/)           |
| 5   | UNI  | [Uniswap](https://uniswap.org/)             |


### Period Start Details

For any rebalancing, the values for market cap and price USD of the tokens are observed on [Coinmarketcap](https://coinmarketcap.com/) for convenience. The precisions are 100 million for the market cap and 1 cent for the token price USD respectively, in line with the data on the historical graphs on [Coinmarketcap](https://coinmarketcap.com/) to simplify verification.

As of 2022-03-21 08:00 UTC

|Token|Market Cap|Market Cap %|Price USD|Circulating Supply|% * 1 USD|# tokens|
|:---|---:|---:|---:|---:|---:|---:|
|Aave|2,100,000,000|3.70%|150.80|13,652,778.59|0.0494|0.000328|
|Cake|1,900,000,000|2.72%|6.52|284,736,222.59|0.0447|0.006855|
|Link|6,900,000,000|12.47%|14.76|467,009,549.52|0.1623|0.010997|
|Luna|34,400,000,000|70.45%|94.46|364,339,904.53|0.8092|0.008567|
|Uni|6,400,000,000|10.67%|9.36|687,539,809.32|0.1506|0.016085|
||||||||
|DEFI Index |51,700,000,000 |100.00% |||1.2162 ||

As of 2021-09-21 08:00 UTC

|Token	|Market Cap	|Market Cap %	|Price USD	|Circulating Supply	|% * 1 USD	|# tokens	|
|:---	|---:	|---:	|---:	|---:	|---:	|---:	|
|Aave	|4,000,000,000	|9.06%	|303.73	|13,169,591.41	|0.0906	|0.000298	|
|Cake	|4,420,000,000	|10.02%	|19.77	|223,571,067.27	|0.1002	|0.005066	|
|Link	|10,970,000,000	|24.86%	|24.19	|453,493,179.00	|0.2486	|0.010276	|
|Luna	|11,640,000,000	|26.38%	|29.08	|400,275,103.16	|0.2638	|0.009070	|
|Uni	|13,100,000,000	|29.69%	|21.41	|611,863,615.13	|0.2969	|0.013865	|
|	|	|	|	|	|	|	|
|DEFI Index	|44,130,000,000	|100.00%	|	|	|1.0000	|	|

### Period Performance

 - To have reasonably liquid price observation sources for the index performance, the price of the tokens is observed against Tether (USDT) on the following 3 exchanges: [Binance](https://www.binance.com/), [Gate.io](https://www.gate.io/) and [KuCoin](https://www.kucoin.com/). 
 - on the 3 token vs. USDT prices the median is taken.
 - At the same time the USDT vs. USD price is also observed on the [Binance US](https://www.binance.us/), [Bitfinex](https://www.bitfinex.com/) and [Coinbase](https://www.coinbase.com/),  and again the median is taken. 
 - Finally, for each token the price vs. USD is calculated, by using the two median prices.
 - These values enter the performance formula in [Index Value on any Date](https://docs.youves.com/marketsAndData/indexList/Index-Overview#index-value-on-any-date) for the `price_of_token[t=tj, a=i]` at time `t=tj` the start of the series `s=j` and for `price_of_token[t=tk, a=i]` at time `t=tk` during or at the end of the series `s=j`.  

### Change of Constituents and/or Number of Constituents

The youves governance process can alter the index composition and the index methodology. Constituents can be added, removed or replaced and details of the calculations may be altered if necessary.

