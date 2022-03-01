---
title: Farm Details
---
import useBaseUrl from "@docusaurus/useBaseUrl";

## LP Tokens

### youves Swap

For the flat-curve CFMM swap, the LP tokens are created by this simple formula:

    LP_token_amount = amount_token_A + amount_token_B


## Reward

The weekly reward amount gets distributed to stakers in the farm. Depending on the farm there can be different reward types with different distribution formulas.

### Reward Type

|#| Reward Type | Description |
|:---|:---|:---|
|1| Flat | The rewards are allocated over time, proportionally to the user's stake in the farm and the weekly reward. This is how most farms work.|
|2| Long-term inventive | The the weight of a user's stake is are growing over time, up to the maximum at 180 days age of the stake. More details below. The goal is to incentivise long term staking. |


### Long-Term Incentive

At any time a user's `token_fraction` is equal to 

    token_fraction = number_LP_tokens_of_user / number_LP_tokens_total

The calculation of a user's unweighted rewards `reward_payout` for its `token_fraction` in the farm over time is calcualted the same way as in any normal farm without any long term incentive.

Both `now` and timestamp `ts_applied` have seconds as units. `now` is expressed as the current [Unix Epoch time](https://en.wikipedia.org/wiki/Unix_time).

    max_release_days = 180
    max_release_seconds = max_release_days * 24 * 60 *60 =  15,552,000

To calculate the age at a given time `age_current`, the formula is as follows:

    age_current = MIN(max_release_seconds, now - ts_applied)

The weight at a given time `weight_current` is

    weight_current = age_current/max_release_seconds

The number of LP tokens a user has in the pool at a given moment are called `number_LP_tokens_current`.

Upon adding more LP tokens to the pool, the applied age `age_applied` and `number_LP_tokens_current` get updated. 

    age_applied = (number_LP_tokens_current * age_current + number_LP_tokens_added * 0) / (number_LP_tokens_current + number_LP_tokens_added)
    number_LP_tokens_current = number_LP_tokens_current + number_LP_tokens_added

As a consequence the applied timestamp `ts_applied` is updated as follows:

    ts_applied = now - age_applied 
If the `number_LP_tokens_current` previously was 0, then 

    age_applied = 0 
and 

    ts_applied = now


When claiming rewards, the claim which gets paid out is `weighted_reward_payout`. It is calculated as:

    weighted_reward_payout = reward_payout * weight_current

Furthermore, the residual of `reward_payout - weighted_reward_payout` is distributed proportinally to the ongoing participants in the farm, proportional to their `token_fraction` and finally the claiming user's `reward_payout` gets reset.

    reward_payout = 0 

When claiming without withdrawing LP tokens, the applied timestamp `ts_applied` remains unchanged.

A user's stake of LP tokens can only be withdrawn in full and upon withdrawing, the `weighted_reward_payout` is calculated and the rewards are automatically claimed and the residual rewards are distributed to the farm. 


## Pairs


|#|Pair|Swap Location |Reward Asset| Reward Amount| Reward Type|
|:---|:---|:---|:---|:---|:---|
|1| uUSD/wUSDC | youves swap | YOU | 357.14 per day |Flat|
|1| uUSD/uBTC | Quipuswap | YOU | 142.86 per day |Long-term|


The reward amounts can change over time. Specifically the YOU reward will most likely change once the [halving of the YOU tokens](/governance/Governance-Token#available-you-tokens) happens.


