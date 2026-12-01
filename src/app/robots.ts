import type { MetadataRoute } from "next";
import { getSiteUrl, launchReady } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  const origin = new URL(base);
  const publicOrigin =
    origin.protocol === "https:" &&
    origin.hostname !== "localhost" &&
    !origin.hostname.endsWith(".localhost");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/ar/admin", "/en/admin"],
    },
    // Public preview pages remain crawlable so crawlers can read their noindex metadata.
    ...(launchReady() && publicOrigin
      ? { sitemap: `${base}/sitemap.xml` }
      : {}),
  };
}
