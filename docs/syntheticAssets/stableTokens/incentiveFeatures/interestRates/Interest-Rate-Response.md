
import useBaseUrl from "@docusaurus/useBaseUrl";


## Response Calculation

The platform will raise the interest rates to incentivise the attractiveness of holding synthetic asset. With the increased demand it expects the price of the stable token to increase. Contrary, it will lower the interest rates to incentivise the minting of new stable tokens. With the increased supply it expects the price of the stable token to decrease.

The smart contracts calculate this interest rate response in a non-linear fashion. Larger deviations from the target price have a disproportionately larger interest rate response. The response is an exponential function of the price difference up to a defined certain maximum level. This interest rate response is calculated roughly once a week. The respective time span is the interest rate period.

As the interest rates are calculated by second, the actual numbers are very small. The interest rate response currently runs from +1.85\*10^-9 to -1.85\*10^-9, which is roughly equivalent to +6.0% and -5.6% per annum respectively.

<img alt="Interest Rate Response" src={useBaseUrl("/img/interestRateResponse_copy.png")} />

## Asset Interest Rate 

On a weekly basis the interest rate response is added to the previously applied interest rate. This result is then capped at 2^-28 (about 3.72*10^-9) and floored at 2^-32 (about 2.32*10^-10). In per annum terms these values are roughly equivalent to +12.4% and +0.7% respectively.

The benefit of this two step approach is a resulting equilibrium interest rate found by the algorithm without the developers knowing in advance what it is.

## Translation Interest Rates 

Using compounding.

|per annum (52 weeks)|per second|
|:---|:---|
|15.00%|4.44E-09|
|14.00%|4.17E-09|
|13.00%|3.89E-09|
|12.00%|3.60E-09|
|11.00%|3.32E-09|
|10.00%|3.03E-09|
|9.00%|2.74E-09|
|8.00%|2.45E-09|
|7.00%|2.15E-09|
|6.00%|1.85E-09|
|5.00%|1.55E-09|
|4.00%|1.25E-09|
|3.00%|9.40E-10|
|2.00%|6.30E-10|
|1.00%|3.16E-10|
