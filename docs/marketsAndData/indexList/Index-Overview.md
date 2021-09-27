---
title: Index Overview
---

Currently the following Indices are available on the youves platform.

| #   | Name | Description                                                                           | Index Type |
| :-- | :--- | :------------------------------------------------------------------------------------ | :--------- |
| 1   | [DEFI](/marketsAndData/indexList/DEFI-Details) | A capital weighted price index on the governance tokens of five leading DEFI projects | price index|


## Methodology

Some of the methodology in here may be refined at a later stage. Possibly a rebalancing in several steps and also some clearly defined exception handling. In any case the changes will be clearly communicated, and they will aim to be non-disruptive. 

### Rebalancing

#### Frequency

Semi-annually

#### Rebalancing Datetimes

The observation and the rebalancing happen at the same time.

The observation of values for the rebalancing is done on coinmarketcap.com.

The rebalancing time is 08:00 UTC.
The rebalancing dates are the 21 September and 21 March in each year, starting from the 21 September 2021.

### Index Constituents

The index constituents and the relevant values are described in each index details page.

### Building Methodology

The index will be rebalanced semi-annually, or ad hoc in case there is the need.
Each rebalancing defines a new series `s` with the timestap `j` of the rebalancing. `t=j_previous` signifies the rebalancing immediately previous to `t=j`.

    Index[t=ti,s=j]

#### Constituent Weights

On any rebalancing datetime `s=j`, the parameters for constituent `a=i` are calculated as follows.

    market_capitalization[s=j, a=i] = outstanding_number_tokens[s=j, a=i] * price_of_token[s=j, a=i]
    total_market_capitalisation[s=j] = sum_{i}(market_capitalisation[s=j, a=i])
    rebalanced_weight[s=j, a=i] = market_capitalisation[s=j, a=i] / total_market_capitalisation[s=j]

    normalised_number_tokens[s=j, a=i] = outstanding_number_tokens[s=j, a=i] / total_market_capitalisation[s=j]

#### Initial Rebalancing Date

The index has a composition
The initial index value on `t=0`, the `Index[t=0, s=0]` will be 1 tez.

    Index[t=0, s=0] = 1 tez

The `market_capitalisation[s=0, a=i]`, `total_market_capitalisation[s=0]` and `weight[s=j, a=i]` are as described above in Period Start Details.

#### Index Value on any Date

The performance of asset `a=i` on date `t=ti` is defined as follows. The current series is `j`, `t=j` is the start datetime of series `j`.

    performance_of_token[t=ti, s=j, a=i] = price_of_token[t=ti, a=i] / price_of_token[t=j, a=i] - 1

The index value on any date `t=ti` is defined as follows. The current series is `j`.

    Index[t=ti, s=j] = Index[t=j, s=j] * sum_{i}(normalised_number_tokens[t=j, a=i] * (performance_of_token[t=ti, s=j, a=i] + 1))

Please note that inbetween observation dates 

#### Subsequent Observation Date

At each subsequent rebalancing date `j` the index value of the new series is set to the value of the old series `j_previous`.

    Index[t=j, s=j] = Index[t=j, s=j_previous]
