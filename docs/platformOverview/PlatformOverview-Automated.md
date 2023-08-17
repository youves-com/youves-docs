---
title: Platform Mechanisms Affecting Balances
---

A lot of effort was put into making the features of the platform understandable for everyday users. However, some specific aspects may need additional explanations, as from a user's perspective, the behaviour may not be as expected. 

Below is a short list of mechanisms which have previously caused questions.

## Step In / Liquidation

> The value of both outstanding youves tracker tokens and locked collateral in my vault is lower than before.


The user's collateral in a vault is exposed to the risk of loss. If the [collateral ratio](/syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Details#terms) drops to the [emergency collateral ratio](/syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Details#terms), the [step in mechanism / liquidation](/syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Details#terms) of the [collateral](/syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Details) can be activated by another user (usually by bots). This user can post and immediately burn (payback) part of the outstanding youves tracker tokens in the vault and as a compensation, gets a bonus out of the excess collateral of the vault.

### Example

An example can be found in the [collateral management example](/syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Example#step-in-numerical-example).


## Bailout / Minter Conversion Right {#minter-converion-right}

*This feature is no longer active in the v3 savings pools.*

> uUSD disappearing from the savings pool.

The [user conversion rights](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/User-Conversion-Introduction) can trigger an involuntary exchange of digital assets. In the case of the [bailout / minter conversion right](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right#minter-conversion-right) a minter can buy back and immediately burn youves tracker tokens staked in the [savings pool / minter conversion pool](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right#minter-conversion-pool) in exchange for locked collateral at an implied rate of 1.25 * [target price](/syntheticAssets/stableTokens/Instances-of-Stable-Tokens). 

### Example

An example can be found in the [bailout / minter conversion right](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right).


## Holder Conversion Right {#holder-converion-right}

> Both outstanding youves tracker tokens and locked collateral in my vault are lower than before.

The [user conversion rights](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/User-Conversion-Introduction) can trigger an involuntary exchange of digital assets. In the case of the [holder conversion right](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Holder-Conversion-Right), a holder of youves tracker tokens can exchange them against locked collateral from a vault at an implied rate of 0.9375 * [target price](/syntheticAssets/stableTokens/Instances-of-Stable-Tokens). This means the holder pays a premium of 6.25% for the conversion. By confirming the conversion, youves tracker tokens are immediately burned in a vault and the corresponding collateral value at the conversion price is taken out of the vault and released to the holder.  

### Example 

An example can be found in the [holder conversion right](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Holder-Conversion-Right).


## Stability Mechanism

This is not yet in use.

