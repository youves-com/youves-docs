---
title: Option Spreads Introduction
---
import useBaseUrl from "@docusaurus/useBaseUrl"; 

The youves option spreads are a tool for users to get short term exposure to the performance of an underlying value. The exposure can be long or short and in any case the downside and the upside are limited.

<img alt="Option Spread Payoff" src={useBaseUrl("/img/optionSpreadPayoff.svg")} />

1. Each option spread pays out between 0 and uUSD 500.
2. They observe an underlying market variable, for example a crypto exchange rate.
    - Currently the only choice is tez/USD.
    - The calculated payoff is in USD. However, the actual payoff will be in uUSD with the explicit assumption 1 USD = 1 uUSD. This is regardless of the current market value of the uUSD. 
2. They have a fixed tenor. 
    - Currently the only possible choice is one week, and they start each week on Wednesday at 12:00 UTC. The one week option spread ends on Wednesday 12:00 UTC a week later.  
    - The initial value is set equal to the observation on Wednesday at 12:00 UTC.
    - Before that there is no exposure to the value of the underlying. 
    - They run until the end of the tenor.
3. There is a liquidity pool with an AMM, which allows users to buy or sell option spreads against the pool.
    - The pool is funded with uUSD by users that are looking for returns on their uUSD.
    - The pool carries the risk and also the returns of offering the option spreads. 
    - The pool receives a fraction of the YOU tokens.
4. From Wednesday 12:00 UTC in week `n-1` to Wednesday 12:00 UTC in week `n` the options which start on Wednesday 12:00 UTC in week `n` can be bought or sold.
    - After Wednesday 11:50 UTC in week `n`, the window opens to buy or sell options starting in week `n+1`.
    - There is currently no secondary market trading on option spreads after the start datetime. This may change in the future.
    - However, bought or sold option spreads can be sold or bought back respectively before the start datetime. 
5. For the coming option spread users can buy or sell multiples of one spread with a payoff between uUSD 0 and uUSD 500 each.

More information can be found in on the [option spread mechanics](/syntheticAssets/optionSpreads/OptionSpreads-Mechanics).    

