import type { MetadataRoute } from "next"

// Set NEXT_PUBLIC_SITE_URL in your deployment env once the site has a custom domain.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://raj-portfolio.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ]
}
