---
title: Indices
---

 
|#|Name|Description|Index Type|
|:---|:---|:---|:---|
|1|DEFI|A capital weighted price index on the governance tokens of five leading DEFI projects | |


## DEFI

The DEFI Index aims to reflect the performance of the decentralised finance space.  

### Rebalancing

#### Frequency

Semi-annually

#### Observation Dates

|#|Date|
|:---|:---|
|1|2021-09-01 10:00|
|2|2022-03-01 10:00|
|3|2022-09-01 10:00|
|4|2023-03-01 10:00|
|5|2023-09-01 10:00|
|6|2024-03-01 10:00|
|...|...|

### Index Constituents 

#### Number of Constituents

The Index is currently set up to contain five constituents.

#### Selection of Constituents

The current constituents are the following.

|#|Name|Project|Market Capitalisation|Weight |
|:---|:---|:---|:---|:---|
|1|UNI |[Uniswap](https://uniswap.org/)| |35|
|2|LINK|[Chainlink](https://chain.link/)||30|
|3|LUNA|[Terra](https://www.terra.money/)||25|
|4|AAVE|[AAVE](https://aave.com/)||20|
|5|CAKE|[PancakeSwap](https://pancakeswap.finance/)||15|

#### Change of Constituents and/or Number of Constituents

The youves governance process can alter the index composition.

### Building Methodology

The index will be rebalanced semi-annually, or ad hoc in case there is the need.
Each rebalancing defines a new series $s$ with the timestap $t$ of the rebalancing. $t=j-1$ signifies the rebalancing immediately previous to $t=j$.

    Index[t=ti,s=j]

#### Constituent Weights

On a rebalancing date $s=j$, the parameters for constituent $a=i$ are calculated as follows.

    market_capitalisation[s=j, a=i] = outstanding_number_tokens[s=j, a=i] * price_of_token[s=j, a=i]
    total_market_capitalisation[s=j] = $\sum_{i} market_capitalisation[s=j, a=i]$ 
    initial_weight[s=j, a=i] = market_capitalisation[s=j, a=i] / total_market_capitalisation[s=j]
    
    normalised_number_tokens[s=j, a=i] = outstanding_number_tokens[s=j, a=i] / total_market_capitalisation[s=j]


#### Initial Rebalancing Date

The index has a composition
The initial index value on t=0, the $Index[t=0,]$ will be 100.

    Index[t=0, s=0] = 100 

The market_capitalisation[s=0, a=i],  total_market_capitalisation[s=0] and weight[s=j, a=i] are as described in constituent weights.

#### Index Value on any Date

The performance of asset a=i on date t=ti is defined as follows. The current series is $j$.

    performance_of_token[t=ti, s=j, a=i] = price_of_token[t=ti, a=i] / price_of_token[t=j, a=i] - 1

The index value on any date t=j+d, d days after the last rebalancing j is defined as follows.

    Index[t=j+d, s=j] = Index[t=j+d, s=j] * $\sum_{i} normalised_number_tokens[t=j, a=i] * performance_of_token[t=ti, s=j, a=i]$

#### Subsequent Observation Date
At each subsequent observation date $j$ the index value is defined as

    Index[t=j, s=j] = Index[t=j, s=j-1]


## Exception Handling

test 

## General Governance