---
title: Postmortem Incident 4
---

# uDEFI Savings Pool Postmortem (Incident #4)

**Date:** 2022-08-08

**Authors:** werner

**Status:** Incomplete, action items in progress

**Summary:** 
1. In uDEFI bailouts tez collateral was expected by the engine. 
2. The bailouts repeatedly led to an essential number (the discount factor) being zero and consequently led to a division-by-zero error when trying to add uDEFI to the savings pool.

**Impact:** 
No funds were directly at risk at any time during the incident.

1. There was a failure to allocate uUSD tokens to savers in the pool after each bailout in the uDEFI savings pool. 
2. The bailouts repeatedly led to an essential number (the discount factor) being zero and consequently led to a division-by-zero error when trying to add uDEFI to the savings pool.


**Root Causes:** 
1. The savings pool was meant to receive tez collateral.
2. The trading above target price of uDEFI led to very large bailouts, which eventually led to numerical precision issues in the discount factor, which is essential for the working of the savings pool.  

**Trigger:** 
1. Any time someone used the bailout in uDEFI with uUSD collateral.
2. Repeated bailouts of >90% of the savings pool.

**Resolution:** 
1. Run an analysis to identify the correct allocation of uUSD to savers in the uDEFI savings pool.
2. The new v3 engine which will be rolled out no longer supports bailouts. uDEFI will likely be subject to a sundown procedure. 
The savings pools of uUSD and uBTC were not affected.

**Detection:** An user mentioned in [discord](https://discord.com/channels/844609594582892564/862598612860534794/987327546406346752), that they could not deposit uDEFI to the savings pool.

**Action Items:**

| Action Item | Type | Owner | State |
| -------- | -------- | -------- | -------- |
| Identify reason for failure | mitigate     | florin     | DONE |
| Deactivate deposit and withdraw in the uDEFI savings pool. | mitigate     | andy     | DONE |
| Run an analysis to identify the correct allocation of uUSD to savers in the uDEFI savings pool. | mitigate     | florin   | OPEN |
| Identify an adequate procedure to close out uDEFI balances for minters and holders.  | mitigate     | werner   | OPEN |
| Migrate to the v3 engines to avoid bailouts and any potential numerical issues with the discount factor.    | mitigate     | florin   | DONE |

## Lessons Learned

### What went well

- No funds were at risk at any time

### What went wrong

1. Last minute change of the expected collateral for the savings pool was not spotted.
2. Very large bailouts compared to the savings pool were not expected.

### Where we got lucky

- The volumes of uDEFI are relatively small, so the impact was limited.

### Conclusion

1. Avoid last minute changes to smart contracts.
2. Also thoroughly test those edge cases which do not present economic attack vectors.

## Timeline
(all times UTC)
- 2022-06-17 12:07 A user [reports](https://discord.com/channels/844609594582892564/862598612860534794/987327546406346752) issues with the uDEFI savings pool
- 2022-06-20 11:00 Initial analyses of the problem.
- 2022-07-25 15:58 Deactivation of uDEFI savings pool in frontend.
- 2022-08-10 12:00 Amendment proposal 008 with workout procedure for uDEFI savings pool and sundown procedure for uDEFI started.

## Further Information 
More details can be found in the [blog post](https://medium.com/@youves/issues-with-the-udefi-savings-pool-8c1ce9412899). 
