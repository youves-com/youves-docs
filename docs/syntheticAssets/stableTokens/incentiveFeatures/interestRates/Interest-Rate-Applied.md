---
title: Applied Interest Rates
---
import useBaseUrl from "@docusaurus/useBaseUrl";

## Asset Interest Rates

An asset interest rate is applied to the balance of stable tokens. The asset interest rate is the result of the calculation explained in [interest rate response](./Interest-Rate-Response). 
In order to earn the interest rate on their stable token balances, holders have to stake stable tokens in the [minter conversion pool](../userConversionRights/Minter-Conversion-Right).  
The application of the rate is done in two steps: At first it is applied to all stable tokens on the platform. Each time the interest amount is calculated, it is made available to holders who have staked stable tokens in the minter conversion pool to which the rate will apply. 

### Example
1. We start with the following assumptions:
    - The current total amount of stable token balances is uUSD 1,000,000. 
    - The asset interest rate per second is 1.55E-09 (roughly 5% per annum). 
    - A fraction of 25% of all stable tokens (uUSD 25,000) is put into the minter conversion pool for saving.
    - Finally the observed time period is four hours.
2. During the course of these four hours (14,400 seconds), the total asset interest rate income on the platform will be roughly uUSD 22.32. This interest income is available for savers in the platform.
3. During this hour only the fraction of 25% of all stable tokens are put into the minter conversion pool for saving. Therefore the interest rate income of uUSD 22.32 will be available for claim by the savers in the pool.
4. Effectively each uUSD in the minter conversion pool is eligible to claim 8.93E-5 uUSD, which is roughly equivalent to a 20% annualised rate over the four hour time period. 

<img alt="Impact of uUSD in saving" src={useBaseUrl("/img/saving_impact_uUSD.svg")} />

<img alt="Impact of uUSD in saving" src={useBaseUrl("/img/saving_impact_percentage.svg")} />


## Liability Interest Rates

The liability interest rate is applied to outstanding stable tokens in vaults. It is equal to the used interest rate plus a spread of 2^-31 (about 4.65E-10), this spread is roughly equivalent to 1.48% in annual interest rates. 

### Example

1. We start with the following assumptions:
    - We follow the example of the asset interest rates and all its parameters.
    - The outstanding stable token amount is also uUSD 1,000,000.
    - The interest rate spread per second is 2^-31 (about 4.65E-10)
    - As a consequence, the liability interest rate per second is 2.02E-09 (roughly 6.54% per annum).
2. During the course of the four hours (14,400 seconds), the total change in libilities though the liability rate on the platform will be roughly uUSD 29.03, resulting in an outstanding stable token amount of roughly 1,029,030. 
3. The liability interest rate affects all oustanding stable tokens equally, there is no additional complexity as in the asset interest rates.

## Platform Interest Income

The spread (difference) in interest rates which is applied to assets and liabilities comprises the interest rate income of the platform. 

<img alt="Minting Process" src={useBaseUrl("/img/interest_rates.svg")} />