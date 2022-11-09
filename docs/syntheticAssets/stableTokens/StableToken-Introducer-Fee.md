---
title: Introducer Fee Programme
---

In the YIP-007 the v3 engine was proposed and accepted. It contains "*A referral system to attract the introduction of new users.*".

## Overview

Upon the creation of new vaults, an introducer can be specified (via wallet address). 

- An introducer can only be set at the time of vault creation. 
- If an introducer is set, it cannot be changed later on. 
- If no introducer is set, it cannot be retrocatively added.

This introducer will receive a YOU token allocation equal to a fraction (the introducer ratio below) of the YOU token allocation of the new minter. The allocation to the introducer is paid additionally, it is not coming from the new minter's allocation.

|#| Token     | Engine| Collateral| Introducer Ratio | Deployed | 0 Minting Fees until |
| :--- | :--- | :---  | :---      | ---:             |:---      | :---                 |
|1| uUSD      | v3    | USDt      | 10.00%           | yes      | n/a                  |
|2| uUSD      | v3    | XTZ/tez   | 10.00%           | yes      | 14 October 2022      |
|3| uUSD      | v3    | SIRS      | 10.00%           | not yet  | tbd                  |
|4| uUSD      | v3    | tzBTC     | 10.00%           | yes      | 11 October 2022      |
|5| uBTC      | v3    | XTZ/tez   | 10.00%           | yes      | 11 October 2022      |
|6| uBTC      | v3    | SIRS      | 10.00%           | not yet  | tbd                  |



### Example

#### Without introducer

1. Minter A does not specify an introducer.
2. New minter A mints 1,000 uUSD in the v3 engine. 
3. Minter A gets allocated `x` YOU tokens per week.

#### With introducer

1. Minter B specifies an introducer C (via introducer link or directly on the smart contract). 
2. New minter B mints 1,000 uUSD in the v3 engine.
3. Minter B gets allocated `x` YOU tokens per week, same as minter A.
4. Introducer C gets `introducer_ratio * x` YOU tokens per week.

## For manual use

Any user D can advertise minting on youves with an introducer link that contains a query string with their wallet (e.g. https://app.youves.com/?ref=tz1...xxx ).
Any new minters which use the link will specify the user D as introducer in newly created v3 vaults.

## For developers

Developers can implement the introducer logic directly in their applications, such as wallets, market places etc.
This way their users can mint uUSD and/or uBTC directly out of the application and the developer gets the introducer allocation.

More information on the engines can be found in the links below:

- Contract on [TzKT](https://tzkt.io/):<br/> https://tzkt.io/KT1JmfujyCYTw5krfu9bSn7YbLYuz2VbNaje/storage/
- Code of the v3 engine with tez collateral:<br/> https://github.com/youves-com/youves-smart-contract/blob/main/contracts/tracker/tez_collateral_tracker_engine_v3.py 
- Code of the v3 engine with token collateral: Token (FA1.2 or FA2):<br/> https://github.com/youves-com/youves-smart-contract/blob/main/contracts/tracker/token_collateral_tracker_engine_v3.py 
- Code of the base engine v3 which contains shared code between the 2 contracts:<br/> https://github.com/youves-com/youves-smart-contract/blob/main/contracts/tracker/base_tracker_engine_v3.py
