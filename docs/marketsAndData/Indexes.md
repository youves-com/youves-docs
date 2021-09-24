---
title: Indexes
---

| #   | Name | Description                                                                           | Index Type |
| :-- | :--- | :------------------------------------------------------------------------------------ | :--------- |
| 1   | DEFI | A capital weighted price index on the governance tokens of five leading DEFI projects |            |

## DEFI

The DEFI Index aims to reflect the performance of the decentralised finance space.

### Rebalancing

#### Frequency

Semi-annually

#### Rebalancing Datetimes

The observation and the rebalancing happen at the same time.

The observation happens on coinmarketcap.com.

The rebalancing time is 08:00 UTC.
The rebalancing dates are the 21 September and 21 March in each year, starting from the 21 September 2021.

### Index Constituents

#### Number of Constituents

The Index is currently set up to contain five constituents.

#### Selection of Constituents

The current constituents are the following.

| #   | Name | Project                                     |
| :-- | :--- | :------------------------------------------ |
| 1   | UNI  | [Uniswap](https://uniswap.org/)             |
| 2   | LINK | [Chainlink](https://chain.link/)            |
| 3   | LUNA | [Terra](https://www.terra.money/)           |
| 4   | AAVE | [AAVE](https://aave.com/)                   |
| 5   | CAKE | [PancakeSwap](https://pancakeswap.finance/) |

#### Period Start Weights

| Date       | AAVE  | CAKE   | LINK   | LUNA   | UNI    |
| :--------- | :---- | :----- | :----- | :----- | :----- |
| 2021-09-21 | 9.06% | 10.02% | 24.86% | 26.38% | 29.69% |
| 2022-03-21 |       |        |        |        |        |
| 2022-09-21 |       |        |        |        |        |
| 2023-03-21 |       |        |        |        |        |
| 2023-09-21 |       |        |        |        |        |

#### Change of Constituents and/or Number of Constituents

The youves governance process can alter the index composition. Constituents can be added, removed or replaced.

### Building Methodology

The index will be rebalanced semi-annually, or ad hoc in case there is the need.
Each rebalancing defines a new series $s$ with the timestap $j$ of the rebalancing. $t=j_previous$ signifies the rebalancing immediately previous to $t=j$.

    Index[t=ti,s=j]

#### Constituent Weights

On a rebalancing datetime $s=j$, the parameters for constituent $a=i$ are calculated as follows.

    market_capitalization[s=j, a=i] = outstanding_number_tokens[s=j, a=i] * price_of_token[s=j, a=i]
    total_market_capitalisation[s=j] = $\sum_{i} market_capitalisation[s=j, a=i]$
    rebalanced_weight[s=j, a=i] = market_capitalisation[s=j, a=i] / total_market_capitalisation[s=j]

    normalised_number_tokens[s=j, a=i] = outstanding_number_tokens[s=j, a=i] / total_market_capitalisation[s=j]

#### Initial Rebalancing Date

The index has a composition
The initial index value on t=0, the $Index[t=0,]$ will be 100.

    Index[t=0, s=0] = 100

The market_capitalisation[s=0, a=i], total_market_capitalisation[s=0] and weight[s=j, a=i] are as described in constituent weights.

#### Index Value on any Date

The performance of asset a=i on date t=ti is defined as follows. The current series is $j$.

    performance_of_token[t=ti, s=j, a=i] = price_of_token[t=ti, a=i] / price_of_token[t=j, a=i] - 1

The index value on any date t=ti is defined as follows. The current series is $j$.

    Index[t=ti, s=j] = Index[t=j, s=j] * $\sum_{i} normalised_number_tokens[t=j, a=i] * (performance_of_token[t=ti, s=j, a=i] + 1)$

#### Subsequent Observation Date

At each subsequent rebalancing date $j$ the index value of the new series is set to the value of the old series $j_previous$.

    Index[t=j, s=j] = Index[t=j, s=j_previous]
