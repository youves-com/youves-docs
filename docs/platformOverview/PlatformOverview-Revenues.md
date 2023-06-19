---
title: Platform Economics and Staking Rewards
---

## Collection of Platform Fees

Platform fees are generated from its users when they interact with the platform in several events and transactions. 


## Minting Fee
By [minting](/syntheticAssets/stableTokens/lifecycle/Minting-and-Burning/) youves tracker tokens, the platform deducts a one-time [minting](/syntheticAssets/stableTokens/lifecycle/Minting-and-Burning/) fee from the amount of tokens minted from the user wallet in tracker tokens. At the instance of minting, the amount of tracker tokens received in a user wallet is usually lower than what was minted because of the minting fee deducted.


## Interest Rate
The platform applies [interest rates](/syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Introduction) to the balances of minters and holders of tracker tokens. There is a liability interest rate/lending fee on the outstanding balances of minters and there is an asset interest rate on the total youves tracker token balance of holders. The minters pay the liability interest rate, while the holders receive the asset interest rate. The interest rates are ongoing fees or rewards, learn more [here](/syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Introduction/).

When the liability and asset interest rates are annualised, the liability interest rate is roughly 1.00% higher than the asset interest rate. This difference is claimed by the platform on an ongoing basis.

The fees collected from the above events are part of the platform revenues and are used to calculate [staking rewards](/governance/Staking-Stability-Mechanism#governance-token-staking) based on when the fees are recognised by the platform. The minting fee is recognized at the instance of minting while to interest rate difference is recognized whenever the platform updates it’s interest rate calculation.


## Platform Expenses, Gas and Storage Fees.

The platform's expenses mostly stem from blockchain-related fees for gas and storage. These expenses arise when the platform deploys new smart contracts or updates existing ones in response to calculation requests. The expenses are deducted from the platform's collected fees (stated above) when determining staking rewards.

## Staking Rewards

Minters can claim governance tokens ([YOU tokens](/governance/Governance-Token)) for free based on their minting volume, or they can purchase them from the market.

Holders of the YOU governance token have the option to stake them.

Stakers of the YOU token are eligible to earn staking rewards from the platform, but if there are ever vaults that have a collateral ratio lower than 100%, the [stability mechanism](/platformOverview/PlatformOverview-Automated#stability-mechanism) will be triggered. As a consequence, the stability mechanism involves locking up the YOU tokens in the staking pool, and using a necessary portion of YOU tokens to recapitalize the vaults up to the [emergency level](/syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Details#terms).
Every second, the platform observes the recognised staking rewards vs. the number of staked YOU tokens. It then calculates the rewards per staked YOU token and allocates them accordingly.

These allocated staking rewards remain available to holders without expiry date and can be claimed at any point in time in the future.

The governance model is further described in section [Governance](/governance/Governance-Token).
