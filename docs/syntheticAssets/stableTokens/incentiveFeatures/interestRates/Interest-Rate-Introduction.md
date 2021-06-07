---
title: Interest-Rates Introduction 
---

Youves' interest rate feature aims to fine-tune the supply and demand of the synthetic assets so that the price of for example a stable token closely matches its reference price. 

The platform will change the level of interest rates on both assets (balances of stable tokens in wallets and in the [minter conversion pool](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right)) and liabilities ([outstanding stable tokens](http://localhost:3000/collateralManagement/Collateral-Management-Details) in vaults) to manage the attractiveness of holding synthetic assets with the goal of staying close to the target price of the soft peg. The two interest rates on assets and liabilities are calculated per second and they move in parallel, whereby the liability interest rate is higher than the asset interest rate by a fixed difference of about 4.65*10^-10. This is roughly equivalent to a difference 1.5% in annual interest rates. 

All things equal, higher interest rates make holding and saving the stable token relatively more attractive and having outstanding stable tokens relatively less attractive. The opposite is true for lower interest rates.

Please note that the asset interest rate is calculated on the total balances of stable tokens, however, it is only paid out proportionally to stable tokens which are staked in the [minter conversion pool](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right). 