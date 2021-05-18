---
title: Collateral Management Details
---

## Terms {#terms}

|Term|Description|
---|---
|Available Collateral
|The net sum of all collateral in a vault. This includes postings and withdrawals by the minter, baking rewards, changes resulting from [step ins](./Collateral-Management-Types#stepin), changes resulting form [minter conversion rights](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right) and [holder conversion rights](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Holder-Conversion-Right).|
|Outstanding Stable Tokens
|The net sum of all stable tokens which have to be burned by the minter to terminate the vault. This includes [minting and burning](/syntheticAssets/lifecycle/Minting-and-Burning), [liability interest rates](/syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Applied), changes resulting from [step ins](./Collateral-Management-Types#stepin), changes resulting form [minter conversion rights](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right) and [holder conversion rights](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Holder-Conversion-Right).  |
|Collateral Ratio
|The USD value of available collateral divided by the USD value of outstanding stable tokens.|
|Target Collateral Ratio
|Collateral ratio which is enforced by the platform at the time of minting.|
|Emergency Collateral Ratio
|If the collateral ratio in a vault is observed at or below the emergency collateral ratio, the vault becomes available for a step in. This remains true until the collateral ratio is observed at or above the target collateral ratio.|

## Eligible Collateral {#eligibleCollateral}

The user may choose between the following eligible collateral types:


|#|Ticker|Description|Target Collateral Ratio|Emergency Collateral Ratio|
---|---|---|---|---
|1|XTZ or tez|The native currency of the Tezos Blockchain.|300%|200%|



## Baking


### Collateral Eligible for Baking

The user may bake the following eligible collateral:

|#|Ticker|Description|
---|---|---
|1|XTZ or tez|The native currency of the Tezos Blockchain.|


### Choice of Bakers

The minter has the freedom to select a baker of his choice.


### Baking Rewards

youves as a platform does not charge a fee to bakers or on the baking rewards. The conditions of any selected baker apply to the user. 

