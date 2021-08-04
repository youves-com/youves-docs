---
title: Platform Feature Overview
---


The following overview of three features should shed some light on similar, yet different aspects of the platform.

### Minting uUSD
XTZ collateral can be locked in a vault to mint uUSD. Minterscan earn the YOU, the governance token of youves. Every week a fixed amount of YOU are issued that minters can claim. This number will halve periodically and as a consequence there is a limited supply of YOU. With fewer minters in the beginning, more YOU will be allocated to the first movers. Finally in case the uUSD trades significantly below the USD, minters have a right to convert your uUSD to tez. Conversion rights are not at the target value of a uUSD, but they protect you from prices that are no longer stable, and allow you to access the XTZ collateral which is backing the uUSD. More information can be found in [minting and burning](/syntheticAssets/lifecycle/Minting-and-Burning). 

Below an illustration showing the relationship of minted amounts and claimable YOU tokens per uUSD per week while the YOU distribution rate is at 40,000 YOU per week.  
<img alt="Required Minted Amount for 1 YOU" src="/img/early_adoption_you_per_uusd_per_week.svg"/>

### Saving uUSD
uUSD can be created through minting or they can be bought on a DEX. This allows to diversify crypto holdings on-chain and it also pays an interest or lending fee. For that, holders of uUSD have to lock their uUSD into a savings contract on youves and will receive the asset interest rate. The savings contracts are systemically relevant, they are functioning as the pool of uUSD that will be used for the conversion rights for minters. The allocation of interest follows an incentive curve that reduces the yield with an increasing number of uUSD locked - again, first movers get more.  Minters eventually have to buy back uUSD to close their vaults. To protect them from exorbitant prices of uUSD, minters have the right to buy back uUSD at a fixed price. Only the uUSD which are put into the savings pool are available for conversion via the [bailout / minter conversion right](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right). More information can be found in [interest rate applied](/syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Applied). 

Below an example with a 5% p.a. interest rate.
<img alt="collateral story 6" src="/img/saving_impact_percentage.svg"/>

### Staking YOU
YOU is the governance token of youves and you can either be earned as a minter or be bought on a DEX. YOU tokens are limited in supply and allow holders to govern the youves platform (refer to the governance section above). YOU also provides access to platform revenues. There are two revenue types: minting fees and a spread on the interest. All revenues are collected by a smart contract and distributed to holders of staked YOU tokens. If a user decides to stake YOU on youves, they will receive portion of the platform’s revenues in uUSD. And similar to the savings contract, youves applies incentives that treat early movers preferentially. More information can be found in [governance token examples](/governance/Governance-Token-Examples). 
