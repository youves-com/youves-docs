---
title: Platform Revenues, Expenses and Profits
---

## Revenues

The platform collects fees from its users as a result of different events and transactions. When [minting](/syntheticAssets/stableTokens/lifecycle/Minting-and-Burning/) youves tracker tokens, 1.5625% of the price of the minted youves tracker token is deducted from the minter's wallet (in tracker tokens). Furthermore, the platform applies [interest rates](/syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Introduction). There is a liability interest rate/lending fee on the outstanding balances of minters and there is an asset interest rate on the total youves tracker token balance of holders. The minters pay the liability interest rate and the holders receive the asset interest rate. The liability interest rate is roughly 1.00% per annum higher than the asset interest rate. This difference is claimed by the platform on an ongoing basis.

The fees are incorporated in the profit calculation whenever they are recognised by the platform. The minting fee is recognized at the act of minting. The amount of interest difference is recognized whenever the platform updates its interest rate calculation. 

## Expenses

Expenses incurred by the platform predominantly consist of blockchain related fees for gas and storage when updating the smart contracts on calculation requests originating from the platform, other expenses are the costs of running and maintaining the frontend. Currently, these expenses are covered by the developer of the platform ([ubinetic AG](https://ubinetic.com/)). This may change in the future.

## Profits

Typically, profits are calculated by deducting the expenses from the revenues. As the expenses are currently negligible and covered by the developer [ubinetic AG](https://ubinetic.com/), the platform's profits are for now equal to the revenues.
This may change in the future, especially if gas and storage costs rise significantly.

## Profit Claims

Minters may claim free governance tokens ([YOU tokens](/governance/Governance-Token)) depending on the volume of their minting activity or they can buy them on the secondary market. 

Besides voting on the further development of the platform, holders of YOU tokens have the possibility to stake their YOU tokens.

These stakers are eligible to receive staking rewards from the platform. However, if there are ever vaults with a collateral ratio under 100%, the [stability mechanism](/platformOverview/PlatformOverview-Automated#stability-mechanism) will be activated. As a consequence the YOU tokens in the staking pool will be locked and the necessary proportion of YOU tokens will be used to recapitalise these vaults all the way up to the [emergency level](/syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Details#terms).
In each second, the platform observes the recognised staking rewards vs. the number of staked YOU tokens, calculates the rewards per staked YOU token and does the allocation. 

These allocated staking rewards remain available to holders without expiry date and can be claimed at any point in time in the future.

The governance model is further described in section [Governance](/governance/Governance-Token).
