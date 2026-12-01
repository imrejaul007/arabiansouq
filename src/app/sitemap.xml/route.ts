import { getPublishedSitemap } from "@/lib/published-sitemap";
import { sitemapResponse } from "@/lib/sitemap-data";

export const dynamic = "force-dynamic";

export function GET(): Promise<Response> {
  return sitemapResponse(getPublishedSitemap);
}
