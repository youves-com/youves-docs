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
    - Let the current total amount of stable token balances be uUSD 1,000,000. 
    - Let the asset interest rate per second be 1.55E-09 (roughly 5% per annum). 
    - Let the a fraction of 25% of all stable tokens (uUSD 25,000) be put into the minter conversion pool for saving.
    - Finally let the observed time be four hours.
2. During the course of these four hours (14,400 seconds), the total asset interest rate income on the platform will be roughly uUSD 22.34. This interest income is available for savers in the platform.
3. During this hour only the fraction of 25% of all stable tokens are put into the minter conversion pool for saving. Therefore the interest rate income of uUSD 22.34 will be available for claim by the savers in the pool.
4. Effectively each uUSD in the minter conversion pool is eligible to claim 8.94E-5 uUSD, which is roughly equivalent to a 20% annualised rate over the four hour time period. 

<img alt="Impact of uUSD in saving" src={useBaseUrl("/img/saving_impact_uUSD.svg")} />

<img alt="Impact of uUSD in saving" src={useBaseUrl("/img/saving_impact_percentage.svg")} />


## Liability Interest Rates

The liability interest rate is applied to outstanding stable tokens in vaults. It is equal to the used interest rate plus a spread of 2^-31 (about 4.65E-10), this spread is roughly equivalent to 1.5% in annual interest rates. 

## Platform Interest Income

The spread (difference) in interest rates which is applied to assets and liabilities comprises the interest rate income of the platform. 

<img alt="Minting Process" src={useBaseUrl("/img/interest_rates.svg")} />