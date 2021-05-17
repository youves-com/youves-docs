module.exports = {
  docs: [
    "Main-Introduction",
    {
      type: "category",
      label: "Platform Overview",
      items: [
        "platformOverview/PlatformOverview-Introduction",
        {
          type: "category",
          label: "Platform Revenues",
          items: [
            "platformOverview/platformRevenues/Income",
            "platformOverview/platformRevenues/Costs",
            "platformOverview/platformRevenues/Profits",
            "platformOverview/platformRevenues/Profit-Claims",
          ],
          collapsed: true,
        },
        //"platformOverview/Stability-Mechanism",
      ],
      collapsed: true,
    },

    {
      type: "category",
      label: "Security",
      items: ["security/Risks", "security/Security-Audit"],
      collapsed: true,
    },

    {
      type: "category",
      label: "Synthetic Assets",
      items: [
        {
          type: "category",
          label: "Stable Tokens",
          items: [
            "syntheticAssets/stableTokens/StableToken-Introduction",
            "syntheticAssets/stableTokens/Instances-of-Stable-Tokens",
            {
              type: "category",
              label: "Lifecycle",
              items: [
                "syntheticAssets/lifecycle/Minting-and-Burning",
                "syntheticAssets/lifecycle/Storage",
                "syntheticAssets/lifecycle/Transfer-Purchase-and-Sales",
              ],
              collapsed: true,
            },
            {
              type: "category",
              label: "Incentive Features",
              items: [
                "syntheticAssets/stableTokens/additionalFeatures/Additional-Features-Introduction",
                {
                  type: "category",
                  label: "Interest Rates",
                  items: [
                    "syntheticAssets/stableTokens/additionalFeatures/interestRates/Interest-Rate-Introduction",
                    "syntheticAssets/stableTokens/additionalFeatures/interestRates/Interest-Rate-Response",
                    "syntheticAssets/stableTokens/additionalFeatures/interestRates/Interest-Rate-Calculation",
                    "syntheticAssets/stableTokens/additionalFeatures/interestRates/Interest-Rate-applied-to-Stable-Token-Balances",
                    "syntheticAssets/stableTokens/additionalFeatures/interestRates/Interest-Rate-applied-to-the-Outstanding-Amounts",
                    "syntheticAssets/stableTokens/additionalFeatures/interestRates/Interest-Rate-Spread",
                  ],
                  collapsed: true,
                },
                {
                  type: "category",
                  label: "User Conversion Rights",
                  items: [
                    "syntheticAssets/stableTokens/additionalFeatures/userConversionRights/UserConversion-Introduction",
                    "syntheticAssets/stableTokens/additionalFeatures/userConversionRights/Minter-Conversion-Pool",
                    "syntheticAssets/stableTokens/additionalFeatures/userConversionRights/Minter-Conversion-Right",
                    "syntheticAssets/stableTokens/additionalFeatures/userConversionRights/Holder-Conversion-Right",
                  ],
                  collapsed: true,
                },
              ],
              collapsed: true,
            },
          ],
          collapsed: true,
        },
        

        
      ],
      collapsed: true,
    },

    {
      type: "category",
      label: "Collateral Management",
      items: [
        "collateralManagement/CollateralManagement-Introduction",
        "collateralManagement/Eligible-Collateral",
        "collateralManagement/Collateral-Management-Types",
      ],
      collapsed: true,
    },

    {
      type: "category",
      label: "Markets and Data",
      items: [
        "marketsAndData/Quotation-Conventions",
        "marketsAndData/Oracles",
        "marketsAndData/Exchanges",
      ],
      collapsed: true,
    },

    {
      type: "category",
      label: "Governance",
      items: [
        
        {
          type: "category",
          label: "Governance Tokens",
          items: [
            "governance/governanceTokens/GovernanceToken-Introduction",
            "governance/governanceTokens/Governance-Token-Claims",
            "governance/governanceTokens/Voting-Rights",
            {
              type: "category",
              label: "Stability Mechanism",
              items: [
                "governance/governanceTokens/StabilityMechanism/StabilityMechanism-Introduction",
                "governance/governanceTokens/StabilityMechanism/Stability-Mechanism",
                "governance/governanceTokens/StabilityMechanism/Profit-Share",
              ],
              collapsed: true,
            },
          ],
          collapsed: true,
        },
      ],
      collapsed: true,
    },

    "glossary/Glossary",
  ],
};
