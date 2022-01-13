---
title: Swap Details
---
import useBaseUrl from "@docusaurus/useBaseUrl";


## Constant Function Market Maker (CFMM)
The swap feature uses a CFMM with a curve which has the following features. 
1. It is flat around `x = y`. 
2. As in a CPMM, even very high inputs of asset 1 in a trade will never empty the asset 2 side of the trade as the function can make the outgoing asset arbitrarily expensive.  

This flat curve function is suitable for asset pairs that are highly correlated. 

### Formulas

#### Before Fees
    U(x,y) = (x+y)^8 - (x-y)^8

#### Application and Integration of Fees
The fees on each pair will be applied to the gross input on the swap, leaving the net input. The output of the swap is calculated numerically using four iterations of a discretised version of the Newton-Raphson ([MathWorld](https://mathworld.wolfram.com/NewtonsMethod.html) or [Wikipedia](https://en.wikipedia.org/wiki/Newton%27s_method)) method applied to the CFMM curve and the net input.

Below are graphs for the constant sum, the constant product and the constant function.
    
#### Utility Curve
<img alt="utility curve" src={useBaseUrl("/img/utility_curve.png")} />  

Green: Constant Product (Hyperbola)  
Blue: Constant Sum (line)  
Orange: Constant Function  
Source: https://github.com/tezos-checker/flat-cfmm

#### Response Function
<img alt="slippage" src={useBaseUrl("/img/response_function.png")} />

Green: Constant Product (Hyperbola)  
Blue: Constant Sum (line)  
Orange: Constant Function  
Source: https://github.com/tezos-checker/flat-cfmm

## Pairs

Pairs considered for the flat curve CFMM, should be highly correlated.

|#|Pair|Fees |Status |
|:---|:---|:---|:---|
|1| wwBTC<\>tzBTC | 0.15% | Active |
|2| uBTC<\>tzBTC  | 0.15% | Active |
|3| uUSD<\>wUSDC  | 0.15% | Active from Q1 2022 |

50% of the fees go to the platform profits and 50% go to the liquidity providers.

## Liquidity Provision

Any user can become a liquidity provider. 

### Adding Liquidity
For each pair, a user can become a liquidty provider by adding the tokens of the first and the second asset exactly in the same proportion as they are in the liquidity pool at that moment. 

### Removing Liquidity
At any point in time a liquidity provider can remove its share of liquidity from the Swap feature. The proportion of the two assets may be different than what was initially put in. 

