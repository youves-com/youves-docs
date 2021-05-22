/** @type {import('@docusaurus/types').DocusaurusConfig} */
module.exports = {
  title: "youves documentation",
  tagline: "bespoke synthetic assets",
  url: "https://docs.youves.com",
  baseUrl: "/",
  projectName: "docs",
  organizationName: "youves-com",
  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",
  favicon: "img/favicon.ico",
  projectName: "youves-docs",
  themeConfig: {
    navbar: {
      title: "Docs",
      logo: {
        alt: "youves",
        src: "img/youves-logo.svg",
        srcDark: "img/youves-white.svg",
      },
      items: [],
    },
    footer: {
      style: "dark",
      links: [
        /*
        {
          title: "Docs",
          items: [
            {
              label: "Youves",
              to: "/platformOverview/Introduction",
            },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Stack Overflow",
              href: "https://stackoverflow.com/questions/tagged/docusaurus",
            },
            {
              label: "Discord",
              href: "https://discordapp.com/invite/docusaurus",
            },
            {
              label: "Twitter",
              href: "https://twitter.com/docusaurus",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "Blog",
              to: "blog",
            },
            {
              label: "GitHub",
              href: "https://github.com/facebook/docusaurus",
            },
          ],
        },
        */
      ],
      /*
      copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. Built with Docusaurus.`,
      */
    },
  },
  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
          // Please change this to your repo.
          //editUrl: "https://github.com/",
          editUrl: "https://github.com/youves-com/youves-docs/blob/master/",
        },
        /*
        blog: {
          showReadingTime: true,
          // Please change this to your repo.
          editUrl:
            "https://github.com/facebook/docusaurus/edit/master/website/blog/",
        },
        */
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],
};
