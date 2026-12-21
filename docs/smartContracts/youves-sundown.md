---
title: Youves Sundown
---

On 2026-12-10 the youves DAO accepted the following plan to sunset youves. Please find the timeline below. On 2026-12-11, the oracle was reactivated according to the plan. Users should now unwind all of their positions, remove all of their savings, liquidity and farm holdings.

## youves is winding down: what this means for you

*December 9, 2026*

After several years of operation, youves will be wound down. This post explains what happens, when, and what you need to do. The short version: you have until March 1 2027 to close your positions yourself, don't wait until the last moment to remove the assets, act today.

Given the complexity of the endeavour, the final plan may differ slightly from this announcement, based on feasibility. This plan is put to the youves DAO as a proposal (YIP) on December 9. If the YIP is accepted, the youves keyholders will carry out the steps below.

### First, context on what happened with withdrawals from engines?

Due to the security incident in July 2026 impacting the oracles and then shortage of slot availability for security reviews since July 2026 the price feeds that youves relied on have been switched off. As a result, users could no longer withdraw collateral (while burning/repaying of outstanding positions remained possible on most of the newer engines). We are fixing it and youves will be functional again for repayments and withdrawals.

- Withdrawals reopen around December 14.

### The timeline at a glance

- **Dec 9:** announcement and DAO vote start.
- **Dec 14:** prices are live again. You can repay, withdraw and close your vaults. Creating new loans is switched off. Liquidation fees will go entirely to the DAO’s reward collecting contract where possible.
- **Dec 14:** savings stop earning interest, the interest rates are redirected to the youves DAO reward collecting contract. You can withdraw your savings at any time (even before the resume of the price feeds).
- **Dec 31:** the oracles keep publishing the same fixed price: the last index price at 13:00 UTC. Anyone holding u-Assets can swap it for collateral at full value. To accelerate closing of positions loan interest doubles and starting now the interest rate will double every week.
- **Jan 30 2027:** starting now, loan interest doubles every 3 days.
- **Mar 1 2027:** cutoff. Positions still open are closed by the protocol (details below).
- **Mar 15 2027:** YOU holders can claim their share of the wind-down pot.
- **May 31 2027:** last day to reclaim anything from the wind-down pot.
- **June 30 2027:** final payout to YOU holders. The website goes offline, and a guide for using the contracts directly stays available.

### What you should do

#### If you have a vault (a loan)

- Repay your loan and withdraw your collateral before March 1. The website will guide you.
- Interest goes up starting Dec 31, so closing early saves you money.
- If you don't act by March 1: your loan is repaid from your collateral. What is left over goes into a wind-down pot, from which you can claim it back until May 31 2027 with the same wallet. After that, remaining unclaimed amounts go to YOU holders.

#### If you hold uUSD, uBTC or other youves tokens

- From December 31 you can exchange them for collateral at full value (one uUSD for one dollar of collateral), at any time.
- We recommend selling them as early as possible, or exchanging them from December 31. Once the oracles switch to a fixed price, the u-Assets will no longer have a mechanism to track the index price. Also, after March 2027, once youves winds down, trading on exchanges will dry up and the market price may drop below the real value. Exchanging through smart contracts will still be possible, but it gets harder once the website is gone.

#### If you have savings in youves

- Savings stop earning interest around December 14. Everything you saved, including interest earned so far, stays yours.
- Withdraw as soon as possible and preferably before December 31. On the uUSD savings, all earned interest becomes available immediately; there is no waiting period anymore. However because after December 31 the prices will be fixed, the asset can stop tracking the index price.
- Savings pool after March 2027 will convert to collateral of the engines, the converted collateral will be sent to the wind-down pot.
  - The wind-down pot will allow you to claim the converted collateral until May 31 2027, after that the pot is distributed to the YOU holders. Please again, make sure you close your savings position as soon as possible.
  - We will publish the list of affected wallets and amounts.

#### If you hold YOU

- YOU holders get what is in the reward collecting contract and what remains in the wind-down pot: interest paid by remaining borrowers, liquidation fees, and the leftover collateral nobody reclaimed.
- For the distribution, we will create a distribution smart contract, where YOU holders will be able to participate and announce their willingness to claim their share of the pot. Staked YOU will count too; you don't need to unstake.
- In June 2027, everything still in the wind-down pot is shared among the people who claimed their share using their YOU positions.

### What stays the same

- Your funds are never frozen again. From December 14, repaying, withdrawing and exchanging work through the contracts at all times, including after the website goes offline (short pauses are possible if a price feed is briefly unavailable).
- The smart contracts stay on the blockchain. We will publish a step-by-step guide for using them without the website.
- The DAO and YOU staking stay live, so YOU holders can vote and claim their share of the pot.

### Special cases

- uXAU (gold) vault holders and uUSD/SIRS V2 vaults: please contact us. These run on older contracts that need individual handling.
- Large positions: we are reaching out directly via Telegram to help with an orderly exit and potential match-making.

Thank you to everyone who used, built and governed youves over the years.

The youves team

