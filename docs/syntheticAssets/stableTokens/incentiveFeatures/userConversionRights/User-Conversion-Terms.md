---
title: User-Conversion-Terms
---
import useBaseUrl from "@docusaurus/useBaseUrl";

The quotation conventions are defined [here](/marketsAndData/Quotation-Conventions)

<table>
  <tr>
   <td><strong>Term</strong>
   </td>
   <td><strong>Stable Token</strong>
   </td>
   <td><strong>Units</strong>
   </td>
   <td><strong>Value</strong>
   </td>
   <td><strong>Description</strong>
   </td>
  </tr>
  <tr>
   <td>Minter Conversion Price
   </td>
   <td>uUSD
   </td>
   <td>uUSDUSD
   </td>
   <td>1.25
   </td>
   <td>The fixed price expressed in <a href="/marketsAndData/Quotation-Conventions">num&eacute;raire</a> at which a minter can buy back stable tokens from the minter conversion pool against eligible collateral. The exchange rate of stable tokens against eligible collateral will be derived from the minter conversion price and the market price of eligible collateral. 
   </td>
  </tr>
  <tr>
   <td>Holder Conversion Price
   </td>
   <td>uUSD
   </td>
   <td>uUSDUSD
   </td>
   <td>0.94
   </td>
   <td>The fixed price expressed in <a href="/marketsAndData/Quotation-Conventions">num&eacute;raire</a> at which a holder can sell back stable tokens to a minter against eligible collateral. The exchange rate of stable tokens against eligible collateral will be derived from the holder conversion price and the market price of eligible collateral.
   </td>
  </tr>
  <tr id="">
   <td>Holder Conversion Announcement Period
   </td>
   <td>uUSD
   </td>
   <td>hours
   </td>
   <td>24
   </td>
   <td>The time period which a holder has to wait after committing to exercise the holder conversion right until it can sell the stable tokens to a minter against eligible collateral. The time is cut short if there is a volunteer willing to match the conversion by selling eligible collateral.
   </td>
  </tr>
  <tr>
   <td>Volunteer
   </td>
   <td>uUSD
   </td>
   <td>n/a
   </td>
   <td>n/a
   </td>
   <td>During the holder conversion announcement period any minter can step forward and exchange eligible collateral against stable tokens at the holder conversion price.
   </td>
  </tr>

</table>