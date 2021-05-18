---
title: Applied Interest Rates
---

## Asset Interest Rates

Asset interest rate is applied to the balances of stable tokens. The asset interest rate is the result of the calculation explained in [interest rate response](./Interest-Rate-Response). 
In order to earn the interest rates on their stable token balances, holders have to stake some or all of their stable tokens in the [minter conversion pool](../userConversionRights/Minter-Conversion-Right).  
The application of the rate is done in two steps: At first it is applied to the entirety of balances of stable tokens on the platform. Each time the interest amount on the assets is calculated, it is made available to be claimed by holders who have staked stable tokens in the minter conversion pool. 

As an example, if the total amount of stable token balances was 100,000 and the total interest rate over the period of a week was 0.10%, then the interest amount would be 100. These 100 would be made available to claim by holders with stable tokens in the minter conversion pool. The fewer stable tokens are staked, the higher the per token interest income. 

## Liability Interest Rates

The liability interest rate is applied to outstanding stable tokens in vaults. It is equal to the used interest rate plus a spread of 2^-31 (about 4.65*10^-10), this is roughly equivalent to 1.5% in annual interest rates. 

## Platform Interest Income

The difference in interest rates which is applied to assets and liabilities comproises the interest rate income of the platform. 