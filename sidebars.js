module.exports = {
  docs: [
    //"Main-Introduction",
    {
      type: "category",
      label: "Platform Overview",
      items: [
        "platformOverview/PlatformOverview-Introduction",
        "platformOverview/PlatformOverview-Tutorials",
        "platformOverview/PlatformOverview-Revenues",
        "platformOverview/PlatformOverview-Features",
        "platformOverview/PlatformOverview-Automated",
        "platformOverview/PlatformOverview-Details",
        "platformOverview/QuantitativeWhitepaper",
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
        "syntheticAssets/SyntheticAssets-Introduction",
        // {
        //   type: "category",
        //   label: "Lifecycle",
        //   items: [
        //     "syntheticAssets/lifecycle/Minting-and-Burning",
        //     "syntheticAssets/lifecycle/Storage",
        //     //"syntheticAssets/lifecycle/Transfer-Purchase-and-Sales",
        //   ],
        //   collapsed: true,
        // },
        {
          type: "category",
          label: "youves Tracker Tokens",
          items: [
            "syntheticAssets/stableTokens/StableToken-Introduction",
            "syntheticAssets/stableTokens/StableToken-Introducer-Fee",
            {
              type: "category",
              label: "Lifecycle",
              items: [
                "syntheticAssets/stableTokens/lifecycle/Minting-and-Burning",
                "syntheticAssets/stableTokens/lifecycle/Storage",
              ],
              collapsed: true,
            },
            "syntheticAssets/stableTokens/Instances-of-Stable-Tokens",
            {
              type: "category",
              label: "Collateral Management",
              items: [
                "syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Introduction",
                "syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Details",
                "syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Types",
                "syntheticAssets/stableTokens/collateralManagement/Collateral-Management-Example",
              ],
              collapsed: true,
            },
            {
              type: "category",
              label: "Incentive Features",
              items: [
                "syntheticAssets/stableTokens/incentiveFeatures/Incentive-Features-Introduction",
                {
                  type: "category",
                  label: "Interest Rates",
                  items: [
                    "syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Introduction",
                    "syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Calculation",
                    "syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Response",
                    "syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Applied",
                    //"syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-applied-to-the-Outstanding-Amounts",
                    //"syntheticAssets/stableTokens/incentiveFeatures/interestRates/Interest-Rate-Spread",
                  ],
                  collapsed: true,
                },
                {
                  type: "category",
                  label: "User Conversion Rights",
                  items: [
                    "syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/User-Conversion-Introduction",
                    "syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Minter-Conversion-Right",
                    "syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/Holder-Conversion-Right",
                    "syntheticAssets/stableTokens/incentiveFeatures/userConversionRights/User-Conversion-Terms",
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
      label: "Checker Tokens",
      items: [
        "syntheticAssets/checkerTokens/CheckerToken-Introduction",
        "syntheticAssets/checkerTokens/checkerToken-Liquidations",
        "syntheticAssets/checkerTokens/CheckerToken-FAQ",
        "syntheticAssets/checkerTokens/CheckerToken-Glossary",
      ],
      collapsed: true,
    },
    {
      type: "category",
      label: "Swap",
      items: [
        "swap/Swap-Introduction",
        "swap/Swap-Details",
        "swap/Swap-Examples",
        ],
      collapsed: true,
    },  
    {
      type: "category",
      label: "Farm",
      items: [
        "farm/Farm-Introduction",
        "farm/Farm-Details",
        "farm/Farm-Rewards",
        //"farm/Farm-Examples",
        ],
      collapsed: true,
    },
    {
      type: "category",
      label: "Markets and Data",
      items: [
        //"marketsAndData/Quotation-Conventions",
        "marketsAndData/Oracles",
        "marketsAndData/Exchanges",
        {
          type: "category",
          label: "youves Indices",
          items: [
            "marketsAndData/indexList/Index-Overview",
            "marketsAndData/indexList/DEFI-Details",
          ],
          collapsed: true,
        },
      ],
      collapsed: true,
    },

    {
      type: "category",
      label: "Governance",
      items: [
        "governance/Governance-Token",
        //"governance/Governance-Token-Examples",
        "governance/Staking-Stability-Mechanism",
        "governance/YOU-Token-Staking",
        "governance/Governance-Mechanism",
      ],
      collapsed: true,
    },
    {
      type: "category",
      label: "stXTZ",
      items: [
        "stxtz/stXTZ",
        "stxtz/stxtzfaq",
        "stxtz/stxtzonetherlink",
      ],
      collapsed: true,
    },
    {
      type: "category",
      label: "Postmortems",
      items: [
        "postmortems/postmortem_incident_1",
        "postmortems/postmortem_incident_2",
        "postmortems/postmortem_incident_3",
        "postmortems/postmortem_incident_4",
        "postmortems/postmortem_incident_5",
        "postmortems/postmortem_incident_6",
        "postmortems/postmortem_incident_7",
        "postmortems/postmortem_incident_8",
        "postmortems/postmortem_incident_9",
        "postmortems/postmortem_incident_10"
      ],
      collapsed: true,
    },
    "glossary/Glossary",
    "smartContracts/smartcontracts",
    "sundown/youves-sundown",
    "sundown/stxtz-sundown",
  ],
};
