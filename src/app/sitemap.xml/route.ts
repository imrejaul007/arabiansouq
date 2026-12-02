import { getPublishedSitemap } from "@/lib/published-sitemap";
import { getSiteUrl } from "@/lib/site";
import {
  SITEMAP_CHUNK_SIZE,
  sitemapIndexXml,
  sitemapXml,
} from "@/lib/sitemap-data";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  try {
    const entries = await getPublishedSitemap();
    const xml =
      entries.length > SITEMAP_CHUNK_SIZE
        ? sitemapIndexXml(getSiteUrl(), entries.length)
        : sitemapXml(entries);
    return new Response(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return new Response("Sitemap temporarily unavailable. Please retry.", {
      status: 503,
      headers: { "Cache-Control": "no-store", "Retry-After": "60" },
    });
  }
}
