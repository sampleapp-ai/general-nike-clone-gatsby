import type { GatsbyConfig } from "gatsby";

const config: GatsbyConfig = {
  siteMetadata: {
    title: "Fresh Market",
    description: "Fresh Market grocery store",
    siteUrl: "https://www.freshmarket.com",
  },
  plugins: ["gatsby-plugin-postcss"],
  graphqlTypegen: true,
};

export default config;
