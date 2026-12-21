import type { MetadataRoute } from "next";
import { getSiteUrl, launchReady } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = getSiteUrl();
  const indexable = launchReady();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        ...["admin", "cart", "checkout", "account", "orders", "login"].flatMap(
          (path) => ["/" + path, "/ar/" + path, "/en/" + path],
        ),
      ],
    },
    // Public preview pages remain crawlable so crawlers can read their noindex metadata.
    ...(indexable ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}
