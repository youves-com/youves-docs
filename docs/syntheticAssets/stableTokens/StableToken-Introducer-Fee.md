---
title: Introducer Reward Programme
---

The v3 engine, proposed and accepted in YIP-007 contains "*A referral system to attract the introduction of new users.*"

## Overview

Existing youves users can create an introducer link for their connected wallet, after connecting to the frontend. It can be found in the account menu (“Share introducer link”).It can also be created manually by replacing [walletaddress] with the introducers tezos address:

https://app.youves.com/?ref=[walletaddress]

If a new user enters the platform via introducer link, the frontend will identify the introducer and submit it when the new user creates a vault.

The following applies:
- An introducer can only be set at the time of vault creation. 
- If an introducer is set, it cannot be changed later on. 
- Once a vault has been created without an introducer, it is not possible to add one at a later time.

The introducer will receive a YOU token allocation equal to a fraction (the introducer ratio below) of the YOU token allocation of the new minter. The allocation to the introducer is paid additionally, it is not coming from the new minter's allocation.

NOTE: The introducer reward doesn’t apply to the 0% minting fee engines and to the cCHF engine.

|#| Token     | Engine| Collateral| Minting Fee | Introducer Ratio | 
| :--- | :--- | :---  | :---      |  :---       |---:              |
|1| uUSD      | v3    | USDt      | yes         | 10.00%           | 
|2| uUSD      | v3    | XTZ/tez   | yes         | 10.00%           | 
|3| uUSD      | v3    | SIRS      | yes         | 10.00%           | 
|4| uUSD      | v3    | tzBTC     | yes         | 10.00%           | 
|5| uBTC      | v3    | XTZ/tez   | yes         | 10.00%           | 
|6| uBTC      | v3    | SIRS      | yes         | 10.00%           | 
|7| uBTC      | v3    | tzBTC     | yes         | 10.00%           | 
|8| uXTZ      | v3    | USDt      | yes         | 10.00%           |
|8| uXTZ      | v3    | XTZ/tez   | yes         | 10.00%           |
|8| uXTZ      | v3    | SIRS      | yes         | 10.00%           |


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

Developers can implement the introducer logic directly in their applications, such as wallets, market places etc. This way, their users can mint uUSD or uBTC or uXTZ directly out of the application and the developer gets the introducer allocation.

More information on the engines can be found in the links below:

- Contract on [TzKT](https://tzkt.io/):<br/> https://tzkt.io/KT1JmfujyCYTw5krfu9bSn7YbLYuz2VbNaje/storage/
- Code of the v3 engine with tez collateral:<br/> https://github.com/youves-com/youves-smart-contract/blob/main/contracts/tracker/tez_collateral_tracker_engine_v3.py 
- Code of the v3 engine with token collateral: Token (FA1.2 or FA2):<br/> https://github.com/youves-com/youves-smart-contract/blob/main/contracts/tracker/token_collateral_tracker_engine_v3.py 
- Code of the base engine v3 which contains shared code between the 2 contracts:<br/> https://github.com/youves-com/youves-smart-contract/blob/main/contracts/tracker/base_tracker_engine_v3.py
