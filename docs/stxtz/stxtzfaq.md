---
title: stXTZ FAQ
---

###  What is the stXTZ token?
stXTZ is an FA2 compliant token. Each stXTZ token represents a share of the stXTZ pool, which represents the sum of XTZ staked by stXTZ bakers. 

### How is the price of 1 stXTZ calculated? 
 
The price of stXTZ expressed XTZ (stXTZ/XTZ) can be calculated as follows: `price` = `sum of all XTZ staked` / `circulating supply of stXTZ`

The price of stXTZ/XTZ can be fetched via the view `fetch_price` the [stXTZ pool contract](https://better-call.dev/mainnet/KT1FRN2RmitUkyyovtjRMrU1G9zwKzgESXm8/views)

### How can a user get stXTZ?

Two ways:

1. Deposit XTZ in the stXTZ pool, using the stacy.fi frontend or the `deposit` entrypoint on the stXTZ pool contract. Once the deposited XTZ get's staked, stXTZ will be minted to the account specified upon deposit. The price of stXTZ is tracked in the pool contract. A user receives the amount of stXTZ corresponding to the current price.

2. Swap XTZ to stXTZ in the stXTZ/XTZ CPMM. The CPMM is a classic Constant Product Market Maker contract. Liquidity providers can deposit stXTZ and XTZ and earn trading fees. Traders can swap stXTZ to XTZ and vice versa. The price is determined by the liquidity in the CPMM and the tride size, as in any classic CPMM.

### Why do I receive less stXTZ than I deposited XTZ?

After a user deposited XTZ to the stXTZ pool, the user's amount is staked. At this time, the current price of stXTZ is fetched from the pool contract and an amount of stXTZ is minted to the account the user specified. The amount of stXTZ minted is calculated like this:

`stXTZ to mint` = `Deposited XTZ}` \ `current stXTZ/XTZ price`

