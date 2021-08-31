<!-- Output copied to clipboard! -->

<!-----
NEW: Check the "Suppress top comment" option to remove this info from the output.

Conversion time: 1.275 seconds.


Using this Markdown file:

1. Paste this output into your source file.
2. See the notes and action items below regarding this conversion run.
3. Check the rendered output (headings, lists, code blocks, tables) for proper
   formatting and use a linkchecker before you publish this page.

Conversion notes:

* Docs to Markdown version 1.0β29
* Thu Apr 15 2021 00:22:55 GMT-0700 (PDT)
* Source doc: Youves uUSD Documentation
* Tables are currently converted to HTML tables.
----->



# Youves Platform Documentation


### An outline for the online repository on Github


## Platform Overview


### Intro

youves is a decentralised, non-custodial platform for the creation and management of synthetic assets that are secured by eligible collateral. Synthetic assets creators earn a passive income whilst the newly created synthetic asset represents a transparent and new asset on the blockchain.


### Platform PnL


#### Revenue model


#### Income

The platform collects fees from its users upon the minting of a new synthetic asset. Secondly, a spread of the interest rates that are applied to the synthetic assets from the token buyers. Finally, youves collects fees on the exercise of options and on the liquidation of undercollateralized vaults.


#### Costs

The costs of the platform consist mainly of blockchain related fees for gas and storage for updating the smart contracts on centrally requested calculations.


#### Profits

Profits are periodically calculated as the revenues minus the costs.


#### Profit Distribution

Profits collected by youves are collected in smart contracts and are periodically distributed to those holders of youves’ governance token (YOU token) which have staked their governance tokens into the Bail Out Fund. The Governance model is described under the section “Governance”.


### Bail Out Mechanism

In case the collateral management mechanism fails on one or more vaults of any product, the bail out mechanism may be activated and staked governance tokens will be sold in the market against the product in question or eligible collateral to liquidate the undercollateralized vaults or pay compensation to liquidators of undercollateralized vaults.


## Security


### Risks


#### Protocol Level Risks


#### Economic Risks


#### Great care has been put into the feature design of the Platform: However, unforeseen combinations of economic events may create situations in which the incentive structure of the Platform is no longer ideal for the continued operation of the platform.


#### Liquidation Risk

Minters need to maintain adequate Collateralization Levels in Vaults, otherwise they run the risk of being (partially) liquidated by a third party and paying out a bonus out of their excess collateral.


#### Tracking Risk


#### The Stable Token has a soft peg and is not guaranteed to track the Target Price of 1 USD exactly at any time. Even though there are mechanisms in place which aim to facilitate a close tracking, the value may diverge above or below the target price for extended periods of time.


#### RIsks in the Tooling


#### Risks of Software Bugs/Logic Issues


#### Risk of Malicious Operators


#### The Platform works with economic incentives to encourage certain behaviour from its users. In theory a malicious operator with access to large funds and no intention of making money could ignore the incentive structure of the Platform and create unintended outcomes.


### Security Audit


## Products


### Lifecycle


#### Minting and Burning

Once a user has registered on the Platform, they can connect their wallet and open a Vault. On the Platform the acts of creating and destroying synthetic products are called Minting and Burning respectively. Once a Vault has been funded with Eligible Collateral, up to a defined Target Amount of synthetic products can be minted from this Vault. The owner of such a Vault is a Minter. 

Once Minters want to retrieve the locked collateral, they can post all the outstanding synthetic products into the Vault, burn the products and release the collateral.


#### Transfer, Purchase and Sales

Minted synthetic products can be transferred, bought and sold without any restrictions.


#### Storage


#### The Vault will store the posted Collateral, staked Governance Tokens and Stable Tokens which are posted to the Options Pool. Any other instance of synthetic products such as Governance Tokens or Stable Tokens have to be either held in the user’s wallet or in the storage of a 3rd party, for example a DEX.


### Stable Tokens 


#### Intro

The youves tracker token template is an algorithmically managed token with a soft peg to a reference value. Stable Tokens are backed by an amount of eligible collateral which is dynamically managed to maintain in excess of the notional value of the outstanding tokens.

The youves tracker tokens are fungible and perpetual.


#### Instances of Stable Tokens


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
</table>



#### Embedded Options

The embedded options aim to prevent the youves tracker token from moving too far from its target price. Also in case the price does move further, both minters and holders have the option to close out their positions at fixed prices. 


##### Options Pool

Holders of the Stable Token have the possibility to put their Stable Tokens into an Options Pool. The posted Tokens will be available for exercise of the Minter Call Option described below. The posted tokens will also be eligible for collecting the Interest Rate on the balances of the Holders. 


##### Minter Call Option

Prices of the Stable Tokens which are much higher than the Target Price are a problem for Minters that want to close out their vault for any reason. 

To protect Minters from high buyback prices of the Stable Tokens, there is the possibility for Minters to announce their intention to buy back an amount of Stable Tokens out of the Options Pool up to the outstanding amount in their vault at a fixed price above the target price (the minter call option strike price). There is a 24h waiting period during which anya Holder can volunteer and sell the amount of Stable Tokens to the Minter exercising the option at a fixed price slightly below the Strike Price (but still above the Target Price).

If there is no volunteer, then the Minter can buy the amount of Sstable Ttokens from holdings in the Options Pool from a Holder of their choice at the Strike Price.


##### Holder Put Option

Prices of the Stable Tokens way lower than the target price are obviously a problem for Holders.

In order to protect Holders from low market prices of the Stable Tokens, there is the possibility for Holders to announce their intention to sell an amount of Stable Tokens up to the held amount in their vault at a fixed price below the target price (the holder put option strike price). There is a 24h waiting period during which a Minter can volunteer and buy the amount of Stable Tokens from the Holder exercising the option at a fixed price slightly above the Strike Price (but still below the Target Price).

If there is no volunteer, then the Holder can sell the amount of Stable Tokens to a Minter of their choice at the Strike Price.

Besides the protection from low prices, the Holder Put Option also serves as a means to make the collateral backing of the Stable Token tangible for a Holder, similar to the possibility of a delivery of physical gold in a gold ETF.


#### Interest Rates

The interest rate feature aims to fine tune the supply and demand and thereby the exchange rate of the youves tracker tokens to closely match the target rate. There is an interest rate applied to the balances of the Holders of Stable Tokens and a lower interest rate is applied to the balances of Outstanding Stable Tokens of Vaults.


##### Interest Rate Response

Similar to a central bank trying to influence the prices of its currency, the Platform will raise the Interest Rates when attempting to move the price of the Stable Tokens up and it will lower the Interest Rates when attempting to move the price of the Stable Tokens down.

The platform calculates this Interest Rate Response in a non-linear fashion, larger deviations from the Target Price have a disproportionately larger Interest Rate Response. The response is an exponential function of the price difference, up to a definedcertain maximum level. This Interest Rate Response is calculated roughly once a week, this time span is the Interest Rate Period.


##### Interest Rate CalculationCompounding

The calculation of interest rates is done in hourly time steps. As computation in a smart contract should be parsimonious to limit gas fees, the Interest Rate feature of the Stable Tokens uses a mixed approach between simple interest rate and compounded interest rate. The simple interest rate is applied during one Interest Rate Period, however, whenever there is a calculation of interest rate amounts, these amounts get added to the balances which are used as basis for the calculation, in effect this implies a compounding feature. At the end of an Interest Rate Period, the final value of this Period is calculated and added to the balance. Therefore, from one Interest Rate Period to the next, compounding is always applied. The exact mix of simple interest rate and compounding will be the same on both balances of Holders and also on the Outstanding Amount of Vaults, as any calculation will always be done on both sides.

The 


##### Interest Rate applied to Stable Token balances of Holders

The interest rate amount per period is calculated on the entire balances of Stable Token Holders. However, in each period this amount is distributed only to the balances of Stable Tokens which have been Staked in the Options Pool on a pro-rata basis.


##### Interest Rate applied to the Outstanding Amount of Stable Tokens in Vaults

The interest rate calculation on Outstanding Stable Token Amounts is applied to all Outstanding Amounts. The applied Interest Rate is equal to the Interest Rate applied to Stable Token balances of Holders plus a spread of 1.25%


##### Interest Rate Spread


### The platform earns the spread between the interest rate applied to outstanding Stable Tokens on a vault and the interest rate applied to the balances of holders of youves tracker tokens. This spread is collected by the platform weekly. Potential costs are deducted from the revenues to get the profit. This profit is then traded at an appropriate DEX for YOU Governance Tokens, these acquired Governance Tokens are subsequently distributed to the participants in the Bail Out Fund.


## Collateral Management


### Overview

The Stable Token is algorithmically backed by Eligible Collateral. At inception of a Vault, the value of the required collateral is a multitude of value of the minted Stable Tokens, the Vault is over-collateralized. The over-collateralization ratio is chosen in such a way that it is unlikely that sudden drops in the price of the collateral units lead to the value of the collateral being at or below the nominal value of the minted Stable Tokens in a Vault.

If the collateralization level of a Vault falls to or below a defined Emergency Level, then the vault becomes available for a step in by a third party. In such an event, the party stepping in will receive a bonus paid out of the excess collateral of the Vault.


### Eligible Collateral

, the native currency of the Tezos Blockchain.XTZ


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
   <td>XTZ, tez, or ꜩ (\ua729, "Latin small letter tz")
   </td>
   <td>The native currency of the Tezos Blockchain.
   </td>
  </tr>
</table>



#### Staking


##### Collateral Eligible for Staking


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
   <td>XTZ, tez, or ꜩ (\ua729, "Latin small letter tz")
   </td>
   <td>The native currency of the Tezos Blockchain.
   </td>
  </tr>
</table>


XTZ


##### Choice of Bakers


<table>
  <tr>
   <td>#
   </td>
   <td>Address
   </td>
   <td>Name
   </td>
  </tr>
  <tr>
   <td>1
   </td>
   <td>
   </td>
   <td>
   </td>
  </tr>
  <tr>
   <td>2
   </td>
   <td>
   </td>
   <td>
   </td>
  </tr>
</table>



##### Baking Rewards

100% of the baking rewards go to the staker.s


### Collateral Management Types


#### Dynamically Managed 

Each uUSD youves tracker token is over-collateralized with a . 

The Collateral is the 


##### Liquidation


#### Statically Managed


#### This will be a feature in the future.


## Markets and Data


### Quotation Conventions


<table>
  <tr>
   <td>#
   </td>
   <td>Asset Ticker
   </td>
   <td>Numéraire Ticker
   </td>
   <td>FX Pair Quotation
   </td>
   <td>Quotation Convention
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
   <td>The price of one YOU measured in YOU
   </td>
  </tr>
</table>



### Oracles


<table>
  <tr>
   <td>#
   </td>
   <td>Oracle Name
   </td>
   <td>Oracle Address
   </td>
   <td>FX Pair
   </td>
   <td>Quotation in line with convention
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



### DEXs


#### Quipuswap


<table>
  <tr>
   <td>#
   </td>
   <td>DEX Name
   </td>
   <td>DEX Address
   </td>
   <td>FX Pair
   </td>
   <td>Quotation in line with convention
   </td>
  </tr>
  <tr>
   <td>1
   </td>
   <td>Quipuswap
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



## Governance


### Governance Tokens


#### Intro


#### The Platform contains a Governance Token which is used fo


#### Distribution of Governance Tokens


#### Voting Rights


#### Staking and 


##### Distribution of Profit Share


##### Staking and Bail Out Fund


## Glossary
