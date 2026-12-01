import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/lib/env";

/** Production : indexation autorisée. Previews : rien n'est indexé. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: indexable ? [{ userAgent: "*", allow: "/", disallow: "/api/" }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
