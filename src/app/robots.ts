import type { MetadataRoute } from "next";

// The site is not published. Disallow all crawling until hosting is decided.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
