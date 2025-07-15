---
title: stXTZ FAQ
---
import useBaseUrl from "@docusaurus/useBaseUrl";

## stXTZ FAQ

###  What is the stXTZ token?
stXTZ is an FA2 compliant token. Each stXTZ token represents a share of the stXTZ pool, which represents the sum of XTZ staked by stXTZ bakers. 

### How is the price of 1 stXTZ calculated? 
 
The price of stXTZ expressed XTZ (stXTZ/XTZ) can be calculated as follows: `price` = `sum of all XTZ staked` / `circulating supply of stXTZ`

The price of stXTZ/XTZ can be fetched via the view `fetch_price` the [stXTZ pool contract](https://better-call.dev/mainnet/KT1FRN2RmitUkyyovtjRMrU1G9zwKzgESXm8/views)

### How can a user get stXTZ?

Two ways:

1. Deposit XTZ in the stXTZ pool, using the stacy.fi frontend or the `deposit` entrypoint on the stXTZ pool contract. Once the deposited XTZ get's staked, stXTZ will be minted to the account specified upon deposit. The price of stXTZ is tracked in the pool contract. A user receives the amount of stXTZ corresponding to the current price.

2. Swap XTZ to stXTZ in the stXTZ/XTZ CPMM. The CPMM is a classic Constant Product Market Maker contract. Liquidity providers can deposit stXTZ and XTZ and earn trading fees. Traders can swap stXTZ to XTZ and vice versa. The price is determined by the liquidity in the CPMM and the trade size, as in any classic CPMM.

### Why do I receive less stXTZ than I deposited XTZ?

After a user deposited XTZ to the stXTZ pool, the user's amount is staked. At this time, the current price of stXTZ is fetched from the pool contract and an amount of stXTZ is minted to the account the user specified. The amount of stXTZ minted is calculated like this:

`stXTZ to mint` = `Deposited XTZ}` \ `current stXTZ/XTZ price`

When the user redeems stXTZ for XTZ, the same applies: The currently price of stXTZ/XTZ is fetched and the respective amount of XTZ will be unstaked and, after a waiting period will be paid out to the user. Note: Slashings which can occur even after a user initiated the redemption, can impact the amount of XTZ paid out.

### What are the risk involved in holding stXTZ?
Under normal conditions, the price of stXTZ in XTZ should slowly increase as rewards are coming in. But the price of stXTZ/XTZ can also drop, if the baker is being slashed. Slashing is an essential part of the security model of the Tezos Blockchain, [read more here:](https://octez.tezos.com/docs/active/consensus.html#slashing-rio). In this early version of stXTZ only one baker, operated by Ubinetic AG, is staking all the XTZ. In future versions, multiple bakers can take part, but they need to have a separate stake that acts as an insurance against being slashed.

### How long do I need to wait if I stake or unstake?

**Staking** happens almost immediately after a deposit: After a user deposits XTZ to the contract, the automated baker is triggered to claim and stake the amount. In the same operation group, the respective amount of stXTZ will be minted to the account the user's account (or any other, which can be specified on the respective entry point). 

**Unstaking** takes more time, due to protocol contraints. When a user unstakes, the unstake is immediately triggered, but the request will stay in a withdrawal queue until 4 cycles have passed (currently 4 days), then the user can request the final withdrawal of his XTZ. During these 4 days, new baking rewards will not be added to this amount but if slashings occur, the amount to be withdrawn will be slashed pro rata - mirroring the Tezos protocol to some extent.

### Why is the price of stXTZ/XTZ on the staking pool different from the CPMM swap?

While the stXTZ/XTZ price on the staking pool is determined by the amount of XTZ staked / amount of stXTZ in ciculation, the price on the CPMM is determined by market participants and liquidity providers. The CPMM is a classic Constant Product Market maker contract, which inlcudes slippage and fees, depending on the amounts traded and on the existing liqudity.

### What is the total supply of stXTZ?

The supply of stXTZ depends on how many XTZ are deposited in the Stacy staking pool. Upon deposit an amount of stXTZ is minted, depending on the current price of XTZ/stXTZ. The amount of stXTZ cannot be higher than the amount of XTZ in circulation. The total supply of stXTZ is displayed here: [Total supply of stXTZ](https://supply.stacy.fi/supply/total/stxtz).

### Does stacy.fi take part in Tezos governance?

Currently not, but depending on the future stake size, the solution can be extended linked to youves governance. A YIP would set a signal for the next vote and the automated signers would observe and inject the vote according to the YIPs result.

