


<p style="color: red; font-weight: bold">>>>>>  gd2md-html alert:  ERRORs: 0; WARNINGs: 1; ALERTS: 0.</p>
<ul style="color: red; font-weight: bold"><li>See top comment block for details on ERRORs and WARNINGs. <li>In the converted Markdown or HTML, search for inline alerts that start with >>>>>  gd2md-html alert:  for specific instances that need correction.</ul>

<p style="color: red; font-weight: bold">Links to alert messages:</p>
<p style="color: red; font-weight: bold">>>>>> PLEASE check and correct alert issues and delete this message and the inline alerts.<hr></p>



# Youves Platform Documentation


## An outline for the online repository on Github


# Platform Overview


## Introduction

youves is a decentralised, self-governing and non-custodial platform for the creation and management of synthetic assets that are secured by eligible collateral. Synthetic assets creators earn a passive income whilst the newly created synthetic asset represents a transparent and new asset on the blockchain.



## Platform Revenues


### Revenue model 
missing?

### Income

The platform collects fees from its users upon the minting of a new synthetic asset. In addition, the platform applies a higher interest rate on the outstanding stable tokens of minters than on the balances of holders of stable tokens. The spread between the two is revenue for the platform. Finally, the platform collects fees on the exercise of conversion rights and on the liquidation of undercollateralized vaults.


### Cost

Costs incurred by the platform predominantly consist of blockchain related fees for gas and storage when updating the smart contracts on calculation requests originating from the platform. If other costs occur, those would have to be approved by a governance process.


### Profits

Profits are periodically calculated as the revenues minus the costs.


### Profit Distribution

Resulting profits accumulate in smart contracts and can be claimed from time to time by  those holders of youves’ governance token (YOU token) that have staked their governance tokens to fund the bail out mechanism. The governance model is described in section “Governance”.


## Bailout Mechanism

In case the collateral management mechanism fails on one or more vaults of any synthetic asset, the bailout mechanism will be activated by the smart contract and staked governance tokens will be sold in the market against the product in question or eligible collateral to reinstate undercollateralized vaults or pay compensation to users recovering undercollateralized vaults.



# Security


## Risks

youves is a novel and experimental software platform with considerable complexity in terms of users, products and processes. As such any kind of theoretical analysis is required and time and experience with youves will provide the youves ecosystem with data to perform such analysis. With the youves governance mechanisms, the platform is able to strengthen the Platform on an ongoing basis. You use the platform at your own risk.


### Protocol Level Risks

The platform and its smart contracts are built on the Tezos blockchain. Therefore any potential bug in Tezos may affect the Platform as well.


### Infrastructure Risks

Besides the functioning of the Tezos Blockchain an orderly interaction with the Platform is dependent on a number of aspects, such as internet access etc.


### Economic Incentives Risks

Great care has been put into the feature design of the Platform. However, unforeseen combinations of economic events may create situations in which the incentive structure of the Platform is no longer supporting the continuous operation of the platform.


### Market Risk

Markets in Crypto Currencies and Tokens are volatile and exposure to these assets is inherently risky.

Using a Vault to Mint and sell Stable Tokens allows for the build up of leverage in the underlying collateral position. Such leverage will amplify both positive and negative market movements.

There is the risk of gap events in the price of the involved assets, meaning that the prices could experience adverse movements in a discontinuous, jump-like fashion. Such a move could prove too fast and too large for the safety measures of the Platform to react.


### Risk of Holder Conversion Rights for Minters

Minters can be chosen for exercise by Holders of the Stable Tokens to deliver Eligible Collateral in the value of the Holder conversion right Strike Price times the number of Stable Tokens exercised by the , which is below the Target Price. Right before exercising the conversion right, the Stable Token will likely be worth less than the Strike Price, so the selected Minter will probably pay more for the Stable Token than the prevailing market price.


### Risk of Minter Conversion Right for Stable Token Stakers  

Holders of Stable Tokens that choose to stake their Stable Tokens in the monitor conversion pool run the risk that they are chosen for exercise by the Minter conversion right to deliver Stable Tokens against Eligible Collateral in the value of Minter conversion right Strike times the number of Stable Tokens. Right before exercising the conversion right, the Stable Token will likely be worth more than the Strike Price, so the selected Holder will probably receive less for the Stable Token than the prevailing market price.


### Governance Token Staker Risk

Holders of Governance Tokens that choose to stake their Governance Tokens in the Bailout Mechanism run the risk of losing parts or all of their staked Tokens in case the Bail Out Mechanism gets activated.


### Liquidation Risk

Minters need to maintain adequate Collateralization Levels in Vaults, otherwise they run the risk of being (partially) liquidated by a third party and paying out a bonus out of their excess collateral.


### Underlying Reference Asset Risk

Depending on their nature, reference assets of a stable token may experience strong adverse price movements driven by regulatory action or, in case of crypto assets, because of software errors. This price move will be reproduced by the stable token.


### Tracking Risk

The Stable Token has a soft peg and is not guaranteed to track the Target Price exactly at any time. Even though there are mechanisms in place which aim to facilitate a close tracking, the value may diverge above or below the target price for extended periods of time.


### Smart Contract Risk

Smart contracts used for the platform are inherently complex and may contain unexpected errors. There is a formal deployment process with professional care on security relevant issues, however, there is a risk that certain code errors  remain undiscovered. 


### User Risks

There is a risk of user initiated errors. The Platform cannot reverse transactions.


### Risk of Malicious Operators

There is the risk of malicious hack attacks on the Smart Contracts of the Platform.

Furthermore, the Platform works with economic incentives to encourage certain behaviour from its users. In theory a malicious operator with access to large funds and no intention of making money could ignore the incentive structure of the Platform and create unintended outcomes.


## Security Audit

Smart contracts used for the platform were internally reviewed by ubinetic AG, Zug and externally reviewed by X AG, Zurich. Audit reports can be found here [x].


# Synthetic Assets


## Lifecycle


### Minting and Burning

Once a user has connected its wallet on youves, it can open and fund a vault. On the Platform the acts of creating and terminating synthetic assets are called minting and burning respectively. Once a vault has been funded with eligible collateral, the user can mint synthetic assets from his vault within the limit of a defined Target Amount, or collateral requirement.  The owner of such a Vault is now a Minter and the related Target Amount of collateral is now locked in its smart contract on youves. 

The youves platform allows the user to choose between different asset templates that he can use as a basis to mint new synthetic assets. Once Minters want to retrieve the locked collateral, they can post all the outstanding synthetic assets into the Vault, burn these tokens and release the collateral.



### Transfer, Purchase and Sales

Minted synthetic assets can be transferred, bought and sold without any restrictions.


### Storage

The Vault will store the posted Collateral, staked Governance Tokens and Stable Tokens which are posted to the savings pool / minter conversion pool. Any other synthetic assets, including have to be either held in the user’s wallet. Neither the platform nor any other third-party may access the funds of the users of the platform.


## Stable Tokens 


### Introduction

The Stable Token template provides the basis for any third party user to create its own algorithmically managed token with a soft peg to a reference value. Stable Tokens issued by users are backed by an amount of eligible collateral which is dynamically managed to be maintained in excess of the notional value of the outstanding tokens. The stable tokens are fungible and perpetual.



### Instances of Stable Tokens

The user may choose between the following instances of Stable Token templates: \



<table>
  <tr>
   <td><strong>Ticker</strong>
   </td>
   <td><strong>Tracked Underlying</strong>
   </td>
   <td><strong>Target Price</strong>
   </td>
  </tr>
  <tr>
   <td>uUSD
   </td>
   <td>The U.S. Dollar (USD), the official currency of United States of America
   </td>
   <td>The price of one uUSD measured in USD aims to be 1.0.
   </td>
  </tr>
  <tr>
   <td>..
   </td>
   <td>
   </td>
   <td>
   </td>
  </tr>
</table>



### Stabilisation mechanisms

Stable token templates on youves have different incentive mechanisms to strengthen the peg of the stable token to its reference value. Interest rate like features are used to allocate incentives to either the minting party or to the synthetic asset holder with the aim to economically balance the synthetic asset in a non-disruptive manner. User conversion rights exist as an instrument to manage the price tracking more rigorously in situations where the price of the uUSD significantly deviates from the USD reference price. Both, minters and holders, have the right to terminate a token in certain scenarios.


#### Interest Rates

The interest rate feature aims to fine tune the supply and demand so that the price of the stable tokens closely matches the target price. There is an interest rate applied to the balances of the Holders of Stable Tokens and a higher interest rate is applied to the balances of Outstanding Stable Tokens of Vaults.


##### Interest Rate Response

The Platform will raise the Interest Rates to incentivise the attractiveness of the synthetic asset and, with the increased demand, expects the price of the Stable Token to increase. It will lower the Interest Rates to incentivise the minting of new Stable Tokens and, with an increased supply, expects the price of the Stable Token to decrease.

The smart contracts of the platform calculate this Interest Rate Response in a non-linear fashion, larger deviations from the Target Price have a disproportionately larger Interest Rate Response. The response is an exponential function of the price difference, up to a defined certain maximum level. This Interest Rate Response is calculated roughly once a week, this time span is the Interest Rate Period.


##### Interest Rate Calculation


###### Compounding

The calculation of interest rates is done in hourly time steps. As computation in smart contracts should be parsimonious to limit gas fees, the Interest Rate feature of the Stable Tokens uses a mixed approach between simple interest rate and compounded interest rate. The simple interest rate is applied during one Interest Rate Period, however, whenever there is a calculation of interest rate amounts, these amounts get added to the balances which are used as basis for the calculation, in effect this mimics a compounding feature. At the end of an Interest Rate Period, the final value of this Period is calculated and added to the balance. Therefore, from one Interest Rate Period to the next, compounding is applied. The exact mix of simple interest rate and compounding will be the same on both balances of Holders and also on the Outstanding Amount of Vaults, as any calculation will always be done on both sides.


##### Interest Rate applied to Stable Token balances of Holders

The interest rate amount per period is calculated on the entire balances of Stable Token Holders. However, in each period this amount is distributed only to the balances of Stable Tokens which have been Staked in the Conversion Pool on a pro-rata basis.


##### Interest Rate applied to the Outstanding Amount of Stable Tokens in Vaults

The interest rate calculation on Outstanding Stable Token Amounts is applied to all Outstanding Amounts. The applied Interest Rate is equal to the Interest Rate applied to Stable Token balances of Holders plus a spread of 1.25% per annum.


##### Interest Rate Spread

The platform earns the spread between the interest rate applied to outstanding Stable Tokens on a vault and the interest rate applied to the balances of holders of stable tokens. This spread is collected by the platform weekly. 


#### Introduction

The user conversion rights aim to prevent the stable token from moving too far from its target price. Also in case the price does move further, both minters and holders have the option to close out their positions at fixed prices. 


##### Minter Conversion Pool

Holders of the Stable Token have the possibility to put their Stable Tokens into the minter conversion Pool. The posted Tokens will be available for exercise of the Minter conversion right  described below. The posted tokens will also be eligible for collecting the Interest Rate on the balances of the Holders. 


#### Minter Conversion Right

Prices of the Stable Tokens which are much higher than the Target Price are a problem for Minters that want to close out their vault for any reason. To protect Minters from high buyback prices of the Stable Tokens, there is the possibility for Minters to buy back an amount of Stable Tokens out of the Minter Conversion Pool up to the outstanding amount in their vault at a fixed price above the target price (the minter conversion right strike price). 


##### Holder Conversion Right

Prices of the Stable Tokens way lower than the target price are a problem for Holders.In order to protect Holders from low market prices of the Stable Tokens, there is the possibility for Holders to announce their intention to sell an amount of Stable Tokens up to the held amount in their vault at a fixed price below the target price (the holder conversion right strike price). There is a 24h waiting period during which a Minter can volunteer and buy the amount of Stable Tokens from the Holder exercising the conversion right at a fixed price slightly above the Strike Price (but still below the Target Price).

If there is no volunteer, then the Holder can sell the amount of Stable Tokens to a Minter of their choice at the Strike Price.

Besides the protection from low prices, the Holder conversion right also serves as a means to make the collateral backing of the Stable Token tangible for a Holder.


# Collateral Management


## Overview

Synthetic assets created by users on youves are algorithmically backed by Eligible Collateral. At inception of a Vault, the value of the required collateral is a multitude of the value of the minted synthetic assets, in other words the Vault is over-collateralized. The over-collateralization ratio is chosen in such a way that it is unlikely that sudden drops in the price of the collateral units lead to the value of the collateral being at or below the nominal value of the minted Stable Tokens in a Vault.

If the collateralization level of a Vault falls to or below a defined Emergency Level, then the vault becomes available for a step in by a third party. In such an event, the party stepping in will reinstate the collateral ratio by posting and burning Stable Tokens and receive a bonus paid out of the excess collateral of the Vault.


## Eligible Collateral

The user may choose between the following eligible collateral:


<table>
  <tr>
   <td>#
   </td>
   <td>Ticker
   </td>
   <td>Description
   </td>
  </tr>
  <tr>
   <td>1
   </td>
   <td>XTZ or tez
   </td>
   <td>The native currency of the Tezos Blockchain.
   </td>
  </tr>
</table>



### Staking


#### Collateral Eligible for Staking

The user may stake the following eligible collateral:


<table>
  <tr>
   <td><strong>#</strong>
   </td>
   <td><strong>Ticker</strong>
   </td>
   <td><strong>Description</strong>
   </td>
  </tr>
  <tr>
   <td>1
   </td>
   <td>XTZ or tez
   </td>
   <td>The native currency of the Tezos Blockchain.
   </td>
  </tr>
</table>



#### Choice of Bakers

The minter has the freedom to select a baker of his choice.


#### Baking Rewards

youves as a platform does not charge a fee to bakers. The conditions of any selected baker apply to the user. 


## Collateral Management Types


### Dynamically Managed 

Stable Tokens use a dynamically managed over-collateralization with Eligible Collateral to back the target value. Minters are required to maintain the collateralization ratio above a certain boundary, the Emergency Level. They can do this by either posting more Eligible Collateral to the Vault or burning some or all of the Stable Tokens. 


#### Liquidation

Once the collateralization ratio drops below the Emergency Level, the Vault becomes available for Step In by third parties. They can post a certain amount of Stable Tokens in order to get the Vault back to Target Collateral Ratio and collect a Bonus out of the Excess Collateral of the Vault. 


# Markets and Data


## Quotation Conventions on youves


<table>
  <tr>
   <td><strong>#</strong>
   </td>
   <td><strong>Asset Ticker</strong>
   </td>
   <td><strong>Numéraire Ticker</strong>
   </td>
   <td><strong>FX Pair Quotation</strong>
   </td>
   <td><strong>Quotation Convention</strong>
   </td>
  </tr>
  <tr>
   <td>1
   </td>
   <td>XTZ, tez
   </td>
   <td>USD
   </td>
   <td>XTZUSD
   </td>
   <td>The price of one XTZ measured in USD
   </td>
  </tr>
  <tr>
   <td>2
   </td>
   <td>uUSD
   </td>
   <td>USD
   </td>
   <td>uUSDUSD
   </td>
   <td>The price of one uUSD measured in USD
   </td>
  </tr>
  <tr>
   <td>3
   </td>
   <td>XTZ
   </td>
   <td>uUSD
   </td>
   <td>XTZuUSD
   </td>
   <td>The price of one XTZ measured in uUSD
   </td>
  </tr>
  <tr>
   <td>4
   </td>
   <td>XTZ
   </td>
   <td>YOU
   </td>
   <td>XTZYOU
   </td>
   <td>The price of one XTZ measured in uUSD
   </td>
  </tr>
  <tr>
   <td>5
   </td>
   <td>YOU
   </td>
   <td>uUSD
   </td>
   <td>YOUuUSD
   </td>
   <td>The price of one YOU measured in uUSD
   </td>
  </tr>
  <tr>
   <td>6
   </td>
   <td>YOU
   </td>
   <td>USD
   </td>
   <td>YOUUSD
   </td>
   <td>The price of one YOU measured in USD
   </td>
  </tr>
</table>



## Oracles

The following oracles are currently available as price providers.


<table>
  <tr>
   <td><strong>#</strong>
   </td>
   <td><strong>Oracle Name</strong>
   </td>
   <td><strong>Oracle Address</strong>
   </td>
   <td><strong>FX Pair</strong>
   </td>
   <td><strong>Quotation in line with convention</strong>
   </td>
  </tr>
  <tr>
   <td>1
   </td>
   <td>
   </td>
   <td>
   </td>
   <td>XTZuUSD
   </td>
   <td>y
   </td>
  </tr>
  <tr>
   <td>2
   </td>
   <td>
   </td>
   <td>
   </td>
   <td>XTZYOU
   </td>
   <td>y
   </td>
  </tr>
  <tr>
   <td>3
   </td>
   <td>
   </td>
   <td>
   </td>
   <td>YOUuUSD
   </td>
   <td>y
   </td>
  </tr>
</table>



## Exchanges

The following decentralized exchanges are currently available as price providers. The platform neither owns nor controls these DEXs and does not represent or warrant their quality.


<table>
  <tr>
   <td><strong>#</strong>
   </td>
   <td><strong>DEX Name</strong>
   </td>
   <td><strong>DEX Address</strong>
   </td>
   <td><strong>FX Pair</strong>
   </td>
   <td><strong>Quotation in line with convention</strong>
   </td>
  </tr>
  <tr>
   <td>1
   </td>
   <td>..
   </td>
   <td>
   </td>
   <td>XTZuUSD
   </td>
   <td>y
   </td>
  </tr>
  <tr>
   <td>2
   </td>
   <td>
   </td>
   <td>
   </td>
   <td>XTZYOU
   </td>
   <td>y
   </td>
  </tr>
  <tr>
   <td>3
   </td>
   <td>
   </td>
   <td>
   </td>
   <td>YOUuUSD
   </td>
   <td>y
   </td>
  </tr>
</table>



# Governance


## Governance Tokens


### Introduction

The platform includes a Governance Token which users of the platform may solicit under certain conditions. No purchase price is due and the token does not represent a claim against an issuer.. The governance token is used to vote on governance items on the Platform and to distribute Platform Profits. It is freely tradeable and fungible.


### Governance Tokens Claims

There are a given number of governance tokens available to claim every week. In the first 52 weeks this number is 40,000, 10% of which go to ubinetic AG for the maintenance of the platform. The weekly number is reduced by 5% after every 52 week span. E.g. 38,000 per week in weeks 53 - 104 and 36,100 per week in weeks 105 - 156 etc. 

Governance Tokens are awarded at no cost to Minters based upon locked collateral in Vaults. They can be solicited by Minters in intervals of their choice. However, Minters have no obligation to actually collect them. Unclaimed Governance Tokens will remain reserved for future claim from those Minters without any expiration date.


### Voting Rights

Holders of Governance Tokens have the right to vote on governance items of the platform. The total number of votes is equal to the total number of Governance Tokens in existence at the time, including unclaimed ones. There is a quorum of [X%] for Final Votes. The voting has the following features:


<table>
  <tr>
   <td><strong>Type</strong>
   </td>
   <td><strong>Numerical Values</strong>
   </td>
   <td><strong>Ordinal Values</strong>
   </td>
  </tr>
  <tr>
   <td>Pre-Selection
   </td>
   <td>Suggestion and agreement on parameters and values to be voted on.
<p>
(E.g. increase Minting Fee to value x).
   </td>
   <td>Suggestion and agreement on values to be included or excluded. \
(E.g. include oracle y into the selection of oracles.)
   </td>
  </tr>
  <tr>
   <td>Final Vote
   </td>
   <td colspan="2" >Accept or decline the parameter change based on a simple majority.
   </td>
  </tr>
</table>



### Bail Out Fund

Holders of Governance Tokens can choose to stake their Governance Tokens in the Bail Out Fund. Doing this allows those Governance Token Holders to claim a share of the Platform Profits. However, in case one or several Vaults become under-collateralized, such that a third party intervention is no longer profitable, Governance Tokens from the Bail Out Fund Vault will be used to collateralise these Vaults. 


#### Profit Share

Each week the platform profit is allocated in YOU and on a pro-rata basis to the holders of staked Governance Tokens.


#### Bail Out Mechanism

In case of under-collateralized Vaults, the Bail Out Fund will sell some or all of the Governance Tokens in the market against eligible collateral until all the Vaults in question have adequate Collateral or until the Bail Out Fund runs out of Governance Tokens.

 
# Glossary


<table>
  <tr>
   <td><strong>Term</strong>
   </td>
   <td><strong>Description</strong>
   </td>
  </tr>
  <tr>
   <td>Bail Out Fund
   </td>
   <td>Fund that accumulates in a smart contract for the purpose to reinstate undercollateralised vaults
   </td>
  </tr>
  <tr>
   <td>Bail Out Mechanism
   </td>
   <td>Mechanism where YOU token are sold against eligible collateral to reinstate undercollateralised vaults
   </td>
  </tr>
  <tr>
   <td>Baker, baking
   </td>
   <td>Validators of the Tezos Blockchain are called Baker, baking XTZ means staking in the Tezos context
   </td>
  </tr>
  <tr>
   <td>burn
   </td>
   <td>To delete or terminate existing tokens
   </td>
  </tr>
  <tr>
   <td>claim
   </td>
   <td>Activity reuqired to request tokens from a smart contract
   </td>
  </tr>
  <tr>
   <td>Collateral
   </td>
   <td>Assets pledged in youves vaults as security for the value of the minted and outstanding synthetic assets
   </td>
  </tr>
  <tr>
   <td>compounding
   </td>
   <td>Earning interest on youves stems from both, the initial principal and the accumulated earnings from preceding periods
   </td>
  </tr>
  <tr>
   <td>DEX
   </td>
   <td>Decentralised Exchange that runs on a blockchain protocol
   </td>
  </tr>
  <tr>
   <td>fungible
   </td>
   <td>Something of such a nature that one part or quantity may be replaced by another equal part or quantity
   </td>
  </tr>
  <tr>
   <td>gap risk, gap events
   </td>
   <td>A large, adverse market movement which happens too quick for people and/or algorithms to react
   </td>
  </tr>
  <tr>
   <td>gas and storage
   </td>
   <td>Transaction cost and storage cost on a blockchain, here on Tezos
   </td>
  </tr>
  <tr>
   <td>mint, Minter
   </td>
   <td>A person opening a vault and minting synthetic assets
   </td>
  </tr>
  <tr>
   <td>non-custodial
   </td>
   <td>A person opening a vault, posting collateral and minting synthetic assets
   </td>
  </tr>
  <tr>
   <td>Oracle
   </td>
   <td>Third party or decentralized data feed services that provide external data / off-chain data it onto the blockchain.
   </td>
  </tr>
  <tr>
   <td>perpetual
   </td>
   <td>never ending, without a defined maturity date
   </td>
  </tr>
  <tr>
   <td>Platform
   </td>
   <td>youves or the Platform a non-custodial and decentralised software built on Tezos and owned by its users
   </td>
  </tr>
  <tr>
   <td>Reference asset
   </td>
   <td>For stable tokens the asset which is the target of the soft peg.
   </td>
  </tr>
  <tr>
   <td>Smart Contracts
   </td>
   <td>A smart contract is a computer program or a transaction protocol which is intended to automatically execute, control or document legally relevant events and actions according to the terms of a contract or an agreement.
   </td>
  </tr>
  <tr>
   <td>soft peg
   </td>
   <td>A method of aiming to match a target price of a tracker/stable token without actively buying and/or selling in the market.
   </td>
  </tr>
  <tr>
   <td>staking
   </td>
   <td>Actively participating in the risk mitigation measures on youves and receiving a yield or transaction validation services with proof-of-stake collateral
   </td>
  </tr>
  <tr>
   <td>Step in
   </td>
   <td>The act of posting stable tokens into a vault which has a collateralization ratio at or below the emergency ratio and receiving bonus.
   </td>
  </tr>
  <tr>
   <td>synthetic assets
   </td>
   <td>Token secured by collateral or other suitable methods.
   </td>
  </tr>
  <tr>
   <td>Tezos Blockchain
   </td>
   <td>Tezos is an open-source platform for assets and applications backed by a global community of validators, researchers, and builders.
   </td>
  </tr>
  <tr>
   <td>token
   </td>
   <td>Denomination of cryptocurrencies or synthetic assets
   </td>
  </tr>
  <tr>
   <td>Tracking
   </td>
   <td>The act of aiming to closely follow the price of a reference asset.
   </td>
  </tr>
  <tr>
   <td>uUSD
   </td>
   <td>Synthetic asset stable token on youves with a soft peg to the US Dollar
   </td>
  </tr>
  <tr>
   <td>vault
   </td>
   <td>An instance of a smart contract which allows users to post collateral and create synthetic assets.
   </td>
  </tr>
  <tr>
   <td>XTZ, tez
   </td>
   <td>The native currency of the Tezos Blockchain.
   </td>
  </tr>
  <tr>
   <td>YOU
   </td>
   <td>The governance token of the youves platform.
   </td>
  </tr>
  <tr>
   <td>youves
   </td>
   <td>youves or the Platform a non-custodial and decentralised software built on Tezos and owned by its users
   </td>
  </tr>
</table>

