---
title: Governance Tokens
---
import useBaseUrl from "@docusaurus/useBaseUrl";

## Introduction

The platform includes the YOU governance token, which users of the platform may solicit under certain conditions. No purchase price is due and the token does not represent a claim against an issuer. The governance token will eventually be used to vote on governance items of the platform and to distribute platform profits. 

## Governance Token Claims

### Opt-Out

Currently there is a distinction between minters of uUSD and of uDEFI. The vaults for the uDEFI token will allow to opt-in or opt-out on the [holder conversion right](/syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Holder-Conversion-Right). Those vaults that do not opt-in, will never be selected for a holder conversion and the collateral in the vault cannot be exchanged for outstanding tokens. However, these vaults will also not receive any YOU tokens. Any one vault can only do the opt-in decision once and it is non reversible. The below description is for uUSD vaults and uDEFI vaults that have opted in. In the future this will be harmnise between different tracker tokens.

### Claim Size for uUSD and uDEFI


|#| Type | Asset| Underlying| Opt-Out<sup>1</sup>| YOU token claim weight [tez]|
|:---|:---|:---|:---|:---|:---|
|1| Tracker Token | uUSD | USD | n/a | outstanding token amount<sup>2</sup> * target price<sup>3</sup>|
|2| Tracker Token | uDEFI | DEFI | no | outstanding token amount<sup>2</sup> * target price<sup>3</sup>|
|3| Tracker Token | uDEFI | DEFI | yes | 0 |
<sup>1</sup> the opt out feature described <a href="/governance/Governance-Token#opt-out">above</a>. 
<br/>
<sup>2</sup> 
The <a href="/syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Details#terms">outstanding token amount</a> in each vault is only observed at the time of the last <a href="/syntheticAssets/stableTokens/lifecycle/Minting-and-Burning">minting or burning</a> action. The change in outstanding token amount caused by the liability interest since the last minting or burning action rate is not reflected.
<br/>
<sup>3</sup> The current price of the underlying in tez.


### Available YOU tokens

There is a given number of governance tokens (YOU tokens) available that minters can claim every second. The number of available governance tokens is defined by a schedule. In the first 52 weeks after the launch of the platform 40,000 tokens can be claimed every week, this is equivalent to 0.066137566137 tokens per second. The time span is chosen as a multiple of 52 weeks, 364 days, i.e. roughly one year, to avoid weekly fractions and further complications with leap years. 
An additional 12.50% of governance tokens are created and go to the developer ubinetic AG for the creation and maintenance of the platform in perpetuity. Initially this is 5,000 YOU tokens per week. 
The weekly available YOU token number is reduced by 50% after every 52 week span. 

The total number of governance tokens in existence is finite and will asymptotically approach 4,680,000. 

Governance tokens are awarded at no cost to minters based upon the amount of minters' outstanding youves tracker tokens. They can be solicited by minters in intervals of their choice. Minters have, however, no obligation to actually collect them. Unclaimed governance tokens have no expiration date and minters can claim them even years later.

<img alt="YOU Token Availability Aggregated" src={useBaseUrl("/img/you_token_availability_aggregated.svg")} />

<img alt="YOU Token Availability Per Week" src={useBaseUrl("/img/you_token_availability_per_week.svg")} />

## Availability Schedule

|52-week period|YOU Tokens <br/>per Week <br/>Rest of World|YOU Tokens <br/>per Week <br/>ubinetic|YOU Tokens <br/>per Week <br/>Total|YOU Tokens <br/>aggregated <br/>Rest of World|YOU Tokens <br/>aggregated <br/>ubinetic|YOU Tokens <br/>aggregated <br/>Total|
|:---|:---|:---|:---|:---|:---|:---|
|1| 40,000.00 | 5,000.00 | 45,000.00 | 2,080,000.00 | 260,000.00 | 2,340,000.00 |
|2| 20,000.00 | 2,500.00 | 22,500.00 | 3,120,000.00 | 390,000.00 | 3,510,000.00 |
|3| 10,000.00 | 1,250.00 | 11,250.00 | 3,640,000.00 | 455,000.00 | 4,095,000.00 |
|4| 5,000.00 | 625.00 | 5,625.00 | 3,900,000.00 | 487,500.00 | 4,387,500.00 |
|5| 2,500.00 | 312.50 | 2,812.50 | 4,030,000.00 | 503,750.00 | 4,533,750.00 |
|6| 1,250.00 | 156.25 | 1,406.25 | 4,095,000.00 | 511,875.00 | 4,606,875.00 |
|7| 625.00 | 78.13 | 703.13 | 4,127,500.00 | 515,937.50 | 4,643,437.50 |
|8| 312.50 | 39.06 | 351.56 | 4,143,750.00 | 517,968.75 | 4,661,718.75 |
|9| 156.25 | 19.53 | 175.78 | 4,151,875.00 | 518,984.38 | 4,670,859.38 |
|10| 78.13 | 9.77 | 87.89 | 4,155,937.50 | 519,492.19 | 4,675,429.69 |
|11| 39.06 | 4.88 | 43.95 | 4,157,968.75 | 519,746.09 | 4,677,714.84 |
|12| 19.53 | 2.44 | 21.97 | 4,158,984.38 | 519,873.05 | 4,678,857.42 |
|13| 9.77 | 1.22 | 10.99 | 4,159,492.19 | 519,936.52 | 4,679,428.71 |
|14| 4.88 | 0.61 | 5.49 | 4,159,746.09 | 519,968.26 | 4,679,714.36 |
|15| 2.44 | 0.31 | 2.75 | 4,159,873.05 | 519,984.13 | 4,679,857.18 |
|16| 1.22 | 0.15 | 1.37 | 4,159,936.52 | 519,992.07 | 4,679,928.59 |
|17| 0.61 | 0.08 | 0.69 | 4,159,968.26 | 519,996.03 | 4,679,964.29 |
|18| 0.31 | 0.04 | 0.34 | 4,159,984.13 | 519,998.02 | 4,679,982.15 |
|19| 0.15 | 0.02 | 0.17 | 4,159,992.07 | 519,999.01 | 4,679,991.07 |
|20| 0.08 | 0.01 | 0.09 | 4,159,996.03 | 519,999.50 | 4,679,995.54 |
|21| 0.04 | 0.00 | 0.04 | 4,159,998.02 | 519,999.75 | 4,679,997.77 |
|22| 0.02 | 0.00 | 0.02 | 4,159,999.01 | 519,999.88 | 4,679,998.88 |
|23| 0.01 | 0.00 | 0.01 | 4,159,999.50 | 519,999.94 | 4,679,999.44 |
|24| 0.00 | 0.00 | 0.01 | 4,159,999.75 | 519,999.97 | 4,679,999.72 |
|25| 0.00 | 0.00 | 0.00 | 4,159,999.88 | 519,999.98 | 4,679,999.86 |
|26| 0.00 | 0.00 | 0.00 | 4,159,999.94 | 519,999.99 | 4,679,999.93 |
|27| 0.00 | 0.00 | 0.00 | 4,159,999.97 | 520,000.00 | 4,679,999.97 |
|28| 0.00 | 0.00 | 0.00 | 4,159,999.98 | 520,000.00 | 4,679,999.98 |
|29| 0.00 | 0.00 | 0.00 | 4,159,999.99 | 520,000.00 | 4,679,999.99 |
|30| 0.00 | 0.00 | 0.00 | 4,160,000.00 | 520,000.00 | 4,680,000.00 |
|…|||||||
