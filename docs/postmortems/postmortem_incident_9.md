---
title: Postmortem: YIP-08 Failure Analysis
---

## Summary

YIP-08 will fail to execute due to an issue in the compiled Michelson code. The order of execution for the operations does not match the intended sequence written in SmartPy. Although we employed our `lambda_builder` to reverse (`rev`) the operations, the resulting Michelson lambda attempts to remove an administrator before the DAO had acquired administrative privileges. This sequencing error will lead to the lambda's failure. 

## Detection

The team identified the issue after YIP-08 went live, then proceeded to investigate the root cause. Unfortunatly, the quorum was already reached in the vote, so the DAO community could not be averted beforehand. 

## Resolution

YIP-08 will not be executed, will be cancelled after another grace period (execution delay) as the governance proposal would fail anyway. YIP-09 has been prepared as a corrective measure and has been verified on Ghostnet. This new YIP addresses the ordering issue in the Michelson lambda and ensures that the DAO receives administrative privileges before executing any other operation on the other contracts. 

## Action Items

| Action Item     | Type    | Owner   | State      |
|-----------------|---------|---------|------------|
| Prepare new YIP | fix     | Isacco  | Done       |
| Launch new YIP  | resubmit | Markus  | IN PROGESS |
