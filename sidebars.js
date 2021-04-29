module.exports = {
  docs: [
    "Introduction",
    {
      type: "category",
      label: "Platform-Overview",
      items: [
        "platformOverview/Introduction",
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
        "platformOverview/Bailout-Mechanism",
      ],
      collapsed: true,
    },
    
    {
      type: "category",
      label: "Security",
      items: [
        "security/Risks",
        "security/Security-Audit",
      ],
      collapsed: true,
    },
    
    {
      type: "category",
      label: "Synthetic Assets",
      items: [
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
          label: "Stable Tokens",
          items: [
            "syntheticAssets/stableTokens/Introduction",
            "syntheticAssets/stableTokens/Instances-of-Stable-Tokens",
            {
              type: "category",
              label: "Stabilization Mechanisms",
              items: [
                "syntheticAssets/stableTokens/stabilizationMechanisms/Introduction",
                {
                  type: "category",
                  label: "Interest Rates",
                  items: [
                    "syntheticAssets/stableTokens/stabilizationMechanisms/interestRates/Introduction",
                    "syntheticAssets/stableTokens/stabilizationMechanisms/interestRates/Interest-Rate-Response",
                    "syntheticAssets/stableTokens/stabilizationMechanisms/interestRates/Interest-Rate-Calculation",
                    "syntheticAssets/stableTokens/stabilizationMechanisms/interestRates/Interest-Rate-applied-to-Stable-Token-Balances",
                    "syntheticAssets/stableTokens/stabilizationMechanisms/interestRates/Interest-Rate-applied-to-the-Outstanding-Amounts",
                    "syntheticAssets/stableTokens/stabilizationMechanisms/interestRates/Interest-Rate-Spread" 
                    
                  ],
                  collapsed: true,
                },
                {
                  type: "category",
                  label: "User Conversion Rights",
                  items: [
                    "syntheticAssets/stableTokens/stabilizationMechanisms/userConversionRights/Introduction",
                    "syntheticAssets/stableTokens/stabilizationMechanisms/userConversionRights/Minter-Conversion-Pool",
                    "syntheticAssets/stableTokens/stabilizationMechanisms/userConversionRights/Minter-Conversion-Right",
                    "syntheticAssets/stableTokens/stabilizationMechanisms/userConversionRights/Holder-Conversion-Right"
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
        "collateralManagement/Introduction",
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
        //"governance/Introduction",
        {
          type: "category",
          label: "Governance Tokens",
          items: [
            "governance/governanceTokens/Introduction",
            "governance/governanceTokens/Governance-Token-Claims",
            "governance/governanceTokens/Voting-Rights",
            {
              type: "category",
              label: "Bailout Fund",
              items: [
                "governance/governanceTokens/bailoutFund/Introduction",
                "governance/governanceTokens/bailoutFund/Bailout-Mechanism",
                "governance/governanceTokens/bailoutFund/Profit-Share",
              ],
              collapsed: true,
            },
          ],
          collapsed: true,
        },
      ],
      collapsed: true,
    },
    
    "glossary/Glossary"
    
  ],
};
