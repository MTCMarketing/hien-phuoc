// @ppm-template:role-based-auth
import type { GatsbyConfig } from "gatsby"

const config: GatsbyConfig = {
  siteMetadata: {
    siteUrl: `https://www.yourdomain.tld`,
  },

  graphqlTypegen: true,

  plugins: [
    `gatsby-plugin-vanilla-extract`
  ],
}

export default config