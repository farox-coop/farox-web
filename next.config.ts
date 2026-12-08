import createNextIntlPlugin from "next-intl/plugin"
import type { NextConfig } from "next"

const locales = ["en", "es"]
const withNextIntl = createNextIntlPlugin()

const nextConfig: NextConfig = {
  output: "standalone",

  // Next 16 writes AGENTS.md during dev; disable both managed blocks.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },

  images: {
    remotePatterns: [new URL("https://farox.coop/**")],
  },

  async redirects() {
    const redirectsArray = []

    redirectsArray.push({
      source: "/showcase",
      destination: "/showcase.pdf",
      permanent: true,
    })

    for (const locale of locales) {
      redirectsArray.push({
        source: `/${locale}/showcase`,
        destination: "/showcase.pdf",
        permanent: true,
      })
    }

    return redirectsArray
  },
}

export default withNextIntl(nextConfig)
