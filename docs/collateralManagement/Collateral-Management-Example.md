---
title: Collateral Management Explanations
---

This section aims to illustrate the path dependent nature of the states of vaults. As smart contracts do not automatically run computation without off-chain input, the level of the collateral ratio needs to be actively calculated and observed through an action of a user in order to influence the state of a vault. Therefore, without a user interaction, the vault will not note if a certain collateral ratio is not observed.

The [collateral ratio](./Collateral-Management-Details) in a vault is influenced by a number of factors: Posting and withdrawing collateral by the minter, baking rewards and changes in the collateral FX.

Minters need to closely monitor the [collateral ratio](./Collateral-Management-Details) in order retain adequate levels and avoid a [step in](./Collateral-Management-Details) by a third party. 

In short the following rules apply:

1. If the collateral ratio in a vault is observed by a user at or above the [target collateral ratio](./Collateral-Management-Details), then the vault is adequately collateralized and not open for step ins.
2. If the collateral ratio in a vault is observed by a user at or below the [emergency collateral ratio](./Collateral-Management-Details), then the vault is in NOT adequately collateralized and it is open for step ins.
3. If the collateral ratio in a vault is observed by a user below the target collateral ratio and above the emergency collateral ratio, then the state of the vault depends on which of the two collateral ratios was last observed to be touched or breached. 
    - If the collateral ratio was last observed to be at or above the target collateral ratio, then the vault is in adequately collateralized and not open for step ins.
    - If the collateral ratio was last observed to be at or below the emergency collateral ratio, then the vault is in NOT adequately collateralized and it is open for step ins.

<img alt="flow chart" src="/img/flowchart_collateral.png"/>

### Collateral Ratio Example

For this example it is assumed, that all moves in collateral ratio are caused by moves in collateral FX. 

A vault starts with minting the maximum amount of stable tokens, the collateral FX is pbserved to move slightly up afterwards. 

<img alt="collateral story 1" src="/img/collateralStory_1.png"/>

The collateral FX moves then such that the collateral ratio is observed to breach the target collateral ratio at (1) and drops between the target- and the emergency collateral level. The vault is not open to step ins. 

<img alt="collateral story 2" src="/img/collateralStory_2.png"/>

Next the collateral FX drops so that the collateral ratio is observed to breach the emergency level at (2). The vault is not open for a step in.
Any step in would lead the vault to be back at target collateral ratio again.

<img alt="collateral story 3" src="/img/collateralStory_3.png"/>

Then the collateral FX moves up again so that the collateral ratio is observed to be in-between the target- and the emergency collateral level. The vault remains open for a step in.

<img alt="collateral story 4" src="/img/collateralStory_4.png"/>

The collateral FX moves now such that the collateral ratio is observed breach the target collateral level at (3) to the upside. The vault is no longer open for a step in.

<img alt="collateral story 5" src="/img/collateralStory_5.png"/>

Finally, the collateral FX moves down again, so that the collateral ratio is observed to breach the target collateral level to the downside. This does not change the state of the vault. It is not open for a step in.

<img alt="collateral story 6" src="/img/collateralStory_6.png"/>
