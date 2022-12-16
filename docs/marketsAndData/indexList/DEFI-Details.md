---
title: DEFI Index Details
---

*The indices are no longer active.*

The DEFI Index aims to reflect the performance of a representative selection of tokens in the decentralised finance space.

It follows the methodology outlined in the [Index Overview](/marketsAndData/indexList/Index-Overview).

## Index Constituents

### Number of Constituents

The Index is currently set up to contain four constituents.

### Selection of Constituents

The current constituents are the following.

| #   | Name | Project                                     | 
| :-- | :--- | :---                                        |
| 1   | AAVE | [AAVE](https://aave.com/)                   |
| 2   | CAKE | [PancakeSwap](https://pancakeswap.finance/) |
| 3   | LINK | [Chainlink](https://chain.link/)            |
| 4   | UNI  | [Uniswap](https://uniswap.org/)             |



### Period Performance

 - To have reasonably liquid price observation sources for the index performance, the price of the tokens is observed against Tether (USDT) on the following 3 exchanges: [Binance](https://www.binance.com/), [Gate.io](https://www.gate.io/) and [KuCoin](https://www.kucoin.com/). 
 - on the 3 token vs. USDT prices the median is taken.
 - At the same time the USDT vs. USD price is also observed on the [Binance US](https://www.binance.us/), [Bitfinex](https://www.bitfinex.com/) and [Coinbase](https://www.coinbase.com/),  and again the median is taken. 
 - Finally, for each token the price vs. USD is calculated, by using the two median prices.
 - These values enter the performance formula in [Index Value on any Date](https://docs.youves.com/marketsAndData/indexList/Index-Overview#index-value-on-any-date) for the `price_of_token[t=tj, a=i]` at time `t=tj` the start of the series `s=j` and for `price_of_token[t=tk, a=i]` at time `t=tk` during or at the end of the series `s=j`.  

### Change of Constituents and/or Number of Constituents

The youves governance process can alter the index composition and the index methodology. Constituents can be added, removed or replaced and details of the calculations may be altered if necessary.

