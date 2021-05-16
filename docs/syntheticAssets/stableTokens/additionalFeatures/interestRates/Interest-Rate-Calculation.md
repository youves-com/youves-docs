

## Compounding vs. Linear

The calculation of interest rates is done in hourly time steps. As computation in smart contracts should be parsimonious to limit gas fees, the Interest Rate feature of the Stable Tokens uses a mixed approach between simple interest rate and compounded interest rate. The simple interest rate is applied during one Interest Rate Period, however, whenever there is a calculation of interest rate amounts, these amounts get added to the balances which are used as basis for the calculation, in effect this mimics a compounding feature. At the end of an Interest Rate Period, the final value of this Period is calculated and added to the balance. Therefore, from one Interest Rate Period to the next, compounding is applied. The exact mix of simple interest rate and compounding will be the same on both balances of Holders and also on the Outstanding Amount of Vaults, as any calculation will always be done on both sides.
