---
title: Collateral-Management Introduction
---

Synthetic assets created by users on youves are backed by dynamically managed [collateral](./CollateralManagement-Terms). At inception of a vault, the value of the required collateral is a [multitude](./CollateralManagement-Terms) of the value of the minted synthetic assets, in other words the Vault is over-collateralized. The over-collateralization ratio is chosen in such a way that it is unlikely that sudden drops in the price of the collateral units lead to the value of the collateral being at or below the nominal value of the minted Stable Tokens in a Vault.

If the collateralization level of a Vault falls to or below a defined Emergency Level, then the vault becomes available for a Step In by a third party. In such an event, the party stepping in will reinstate the collateral ratio by posting and burning Stable Tokens and receive a bonus paid out of the excess collateral of the Vault.