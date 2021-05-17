
import useBaseUrl from "@docusaurus/useBaseUrl";


## Response Calculation

The platform will raise the interest rates to incentivise the attractiveness of holding the synthetic asset and, with the increased demand, expects the price of the stable token to increase. It will lower the interest rates to incentivise the minting of new stable tokens and, with an increased supply, expects the price of the stable token to decrease.

The smart contracts of the platform calculate this interest Rate response in a non-linear fashion, larger deviations from the target price have a disproportionately larger interest rate response. The response is an exponential function of the price difference, up to a defined certain maximum level. This interest rate response is calculated roughly once a week, this time span is the interest rate period.

As the interest rates are calculated by second, the actual numbers are very small. The interest Rate response currently runs from +1.85\*10^-9 to -1.85\*10^-9, which is roughly equivalent to +6.0% and -5.6% per annum respectively.

<img alt="test" src={useBaseUrl("/img/interestRateResponse.PNG")} />

## Asset Interest Rate 

On a weekly basis the interest rate response is added to the previously applied interest rate. This result is then capped at 2^-28 (about 3.72*10^-9) and floored at 2^-32 (about 2.32*10^-10). In per annum terms these values are roughly equivalent to +12.4% and +0.7% respectively.

The benefit of this two step approach is, that an equilibrium interest rate can be found by the algorithm without the developers knowing in advance what it is.

