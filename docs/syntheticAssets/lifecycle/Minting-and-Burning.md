---
title: Minting and Burning
---

Once a user has connected its wallet on youves, it can open and fund a vault. On the platform the acts of creating and terminating synthetic assets are called minting and burning respectively. Once a vault has been funded with eligible collateral (XTZ), the user can mint synthetic assets from his vault within the limit of a defined target amount, or collateral requirement. Specifically, at the time of minting, the USD value of the collateral needs to be at least 300% of the target USD value of the minted stable tokens, whereby the target USD value of 1 uUSD is equal to 1 USD. The owner of such a vault is now a minter and the related target amount of collateral is now locked in its smart contract on youves.

The minted stable tokens become the oustanding stable tokens in a vault. It is the minter's responsibility to keep the collateralization ratio above 200%, otherwise the vault becomes available for a step in.

The outstanding stable tokens in a vault are subject to an [interest rate](/syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Introduction), which changes this number.

The stable tokens can be transferred, bought and sold without any restrictions.

Once minters want to retrieve the locked collateral, they can post all the outstanding synthetic assets into the vault, burn these tokens and release the collateral.

In the future the youves platform will allow the user to choose between different asset templates that he can use as a basis to mint new synthetic assets. 
