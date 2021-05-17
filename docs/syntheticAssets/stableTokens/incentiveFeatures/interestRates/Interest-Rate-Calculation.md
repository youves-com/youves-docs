



## Compounding vs. Linear

The calculation of interest rates is done in one second time steps. As computation in smart contracts should be parsimonious to limit gas fees, the interest rate feature of the stable tokens uses a mixed approach between simple interest rate and compounded interest rate. The simple interest rate is applied during one interest rate reriod between calculations , however, whenever there is a calculation of interest rate amounts, these amounts get added to the balances which are used as basis for the calculation, in effect this mimics a compounding feature. At the end of an Interest Rate Period, the final value of this Period is calculated and added to the balance. Therefore, from one Interest Rate Period to the next, compounding is applied. The exact mix of simple interest rate and compounding will be the same on both balances of Holders and also on the Outstanding Amount of Vaults, as any calculation will always be done on both sides.

## Formulas

### 1-Period Case
The 1 period case is trivial:

    Asset[t1] = Asset[t0] * (1 + Interest_Rate)

### 2-Period Case

For the 2-period case, there are two ways of doing the calculation. In any case, this only works if the interest rate does not change. Otherwise two different 1-period calculations have to be made. These can also be extended to n-period cases.

#### 2-Period Simple Interest Rate Calculation
The simple interest rate calculation has the advantage that it is less computationally demanding, especially over a larger number of periods and hence saves on gas and storage fees. However, it is also a little bit less correct as it ignores compounding effects.

    Asset[t2] = Asset[t0] * (1 + 2 * Interest_Rate)

#### 2-Period Compunding Interest Rate Calculation
The compounding interest rate calculation is computationally more demanding.

    Asset[t2] = Asset[t1] * (1 + Interest_Rate) = Asset[t0] * (1 + Interest_Rate)^2

