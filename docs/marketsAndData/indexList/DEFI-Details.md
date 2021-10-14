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

For any rebalancing, the values for market cap and price USD of the tokens are observed on [Coinmarketcap](https://coinmarketcap.com/) for convenience. The precisions are 100 million for the market cap and 1 cent for the token price USD respectively, the tez price USD is observed with precision 0.01 cents, in line with the data on the historical graphs on [Coinmarketcap](https://coinmarketcap.com/) to simplify verification.

As of 2021-09-21 08:00 UTC

|Token|Market Cap|Market Cap %|Price USD|Circulating Supply|% * 1 tez|% * USD|# tokens|
|:---|:---|:---|:---|:---|:---|:---|:---|
|Aave|4,000,000,000.00|9.06%|303.7300|13,169,591.41|.090641|.495083|.001630|
|Cake|4,420,000,000.00|10.02%|19.7700|223,571,067.27|.100159|.547066|.027672|
|Link|10,970,000,000.00|24.86%|24.1900|453,493,179.00|.248584|1.357764|.056129|
|Luna|11,640,000,000.00|26.38%|29.0800|400,275,103.16|.263766|1.440691|.049542|
|Uni|13,100,000,000.00|29.69%|21.4100|611,863,615.13|.296850|1.621396|.075731|
|DEFI Index|44,130,000,000.00|100.00%|||1.000000|5.462000||
|||||||||
|tez|||5.4620|||||

### Period Performance

 - To have reasonably liquid price observation sources for the index performance, the price of the tokens is observed against Tether (USDT) on the following 3 exchanges: [Binance](https://www.binance.com/), [Gate.io](https://www.gate.io/) and [KuCoin](https://www.kucoin.com/). 
 - For each token vs. USDT price the median is taken.
 - At the same time the tez vs. USDT price is also observed on the same three exchanges and again the median is taken. 
 - Finally, for each token the price vs. tez is calculated.
 - These values enter the performance formula in [Index Value on any Date](https://docs.youves.com/marketsAndData/indexList/Index-Overview#index-value-on-any-date) for the `price_of_token[t=tj, a=i]` at time `t=tj` the start of the series `s=j` and for `price_of_token[t=tk, a=i]` at time `t=tk` during or at the end of the series `s=j`.  

### Change of Constituents and/or Number of Constituents

The youves governance process can alter the index composition and the index methodology. Constituents can be added, removed or replaced and details of the calculations may be altered if necessary.

