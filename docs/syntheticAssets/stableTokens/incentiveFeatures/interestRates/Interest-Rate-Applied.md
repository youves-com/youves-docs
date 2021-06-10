---
title: Applied Interest Rates
---
import useBaseUrl from "@docusaurus/useBaseUrl";

## Asset Interest Rates

An asset interest rate is applied to the balance of stable tokens. The asset interest rate is the result of the calculation explained in [interest rate response](./Interest-Rate-Response). 
In order to earn the interest rate on their stable token balances, holders have to stake stable tokens in the [minter conversion pool](../userConversionRights/Minter-Conversion-Right).  
The application of the rate is done in two steps: At first it is applied to all stable tokens on the platform. Each time the interest amount is calculated, it is made available to holders who have staked stable tokens in the minter conversion pool to which the rate will apply. 

Example: If the total amount of stable token balances is 100,000 and the total interest rate over the period of a week is 0.10%, then the resulting interest amount is 100. These 100 can be claimed by holders with stable tokens in the minter conversion pool. The fewer stable tokens are staked, the higher the interest income per token. 

## Liability Interest Rates

The liability interest rate is applied to outstanding stable tokens in vaults. It is equal to the used interest rate plus a spread of 2^-31 (about 4.65*10^-10), this is roughly equivalent to 1.5% in annual interest rates. 

## Platform Interest Income

The difference in interest rates which is applied to assets and liabilities comprises the interest rate income of the platform. 

<img alt="Minting Process" src={useBaseUrl("/img/interest_rates.svg")} />