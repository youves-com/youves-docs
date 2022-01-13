---
title: Collateral Management Details
---
import useBaseUrl from "@docusaurus/useBaseUrl"



## Illustration

<img src="/img/collateral_ratios.svg" alt="Collateral Ratios"/>

## Eligible Collateral {#eligibleCollateral}

The user may choose between the following eligible collateral types:


|#| Token Ticker |Collateral Ticker|Collateral Description|Target Collateral Ratio|Emergency Collateral Ratio|
|:---|:---|:---|:---|:---|:---|
|1| uBTC |XTZ or tez|The native currency of the Tezos Blockchain.|300%|200%|
|2| uBTC |tzBTC LB|The token of the tez/tzBTC lquidity baking.|300%|200%|
|3| uDEFI |uUSD |The youves uUSD stable token.|300%|200%|
|4| uUSD |XTZ or tez|The native currency of the Tezos Blockchain.|300%|200%|
|5| uUSD |tzBTC LB|The token of the tez/tzBTC lquidity baking.|300%|200%|
|6| uXAU |uUSD |The youves uUSD stable token.|300%|200%|




## Baking


### Collateral Eligible for Baking

The user may bake the following eligible collateral:

|#|Ticker|Description|
|:---|:---|:---|
|1|XTZ or tez|The native currency of the Tezos Blockchain.|


### Choice of Bakers

The minter has the freedom to select a baker of its choice.


### Baking Rewards

youves as a platform does not charge a fee to bakers or on the baking rewards. The conditions of any selected baker apply to the user. 

## Terms {#terms}

| Term|Description|
|:---|:---|
| Available Collateral|The net sum of all collateral in a vault. This includes postings and withdrawals by the minter, baking rewards, changes resulting from [step ins](/syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Types#stepin), changes resulting from [bailout / minter conversion rights](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right) and [holder conversion rights](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Holder-Conversion-Right).|
| Collateral Value|The current USD value of the available collateral.|
| Outstanding Stable Tokens|The net sum of all youves tracker tokens [of one type](/syntheticAssets/stableTokens/Instances-of-Stable-Tokens) which have to be burned by the minter to terminate the vault. This includes [minting and burning](/syntheticAssets/stableTokens/lifecycle/Minting-and-Burning), [liability interest rates](/syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Applied), changes resulting from [step ins](/syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Types#stepin), changes resulting form [bailout / minter conversion rights](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right) and [holder conversion rights](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Holder-Conversion-Right).  |
| Total Outstanding Stable Tokens | The total number of outstanding youves tracker tokens [of one type](/syntheticAssets/stableTokens/Instances-of-Stable-Tokens) across the platform. |
| Collateral Ratio, Collateralization Ratio | The USD value of available collateral divided by the USD value of outstanding youves tracker tokens.|
| Collateral FX, Collateral Exchange Rate | The value of one unit of collateral measured in reference currency|
| Target Collateral Ratio | Collateral ratio which is enforced by the platform at the time of minting.|
| Emergency Collateral Ratio | If the collateral ratio in a vault is observed at or below the emergency collateral ratio, the vault becomes available for a step in. This applies until the collateral ratio is re-established at or above the target collateral ratio.|
| Collateral Utilization | The target collateral ratio divided by the collateral ratio.|
| Required Collateral | The amount of collateral, valued at the current exchange rate and given the current outstanding youves tracker tokens, which results in a collateral ratio at target level. |
| Step In, Liquidation|Once the collateralization ratio drops below the emergency collateral ratio, the vault becomes available for step in by third parties. They can post and burn a certain amount of youves tracker tokens in order to 1) get the vault back to target collateral ratio and 2) collect a step in bonus out of the excess collateral of the vault. In total a party providing a step in on a vault will collect collateral with a value of `(1 + step in bonus) * posted youves tracker tokens`. The step in is a crucial aspect of the [incentive features](/syntheticAssets/stableTokens/incentiveFeatures/Incentive-Features-Introduction) of the platform to ensure adequate collateral backing.|  
| Step In Bonus| 12.50% |
| Reference Currency| USD |
| Target Stable Token Value| The outstanding youves tracker tokens times the target price.|

