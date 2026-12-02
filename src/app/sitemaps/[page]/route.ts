import { getPublishedSitemap } from "@/lib/published-sitemap";
import { sitemapChunk, sitemapXml } from "@/lib/sitemap-data";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ page: string }> },
): Promise<Response> {
  const { page } = await params;
  const match = /^([1-9][0-9]{0,5})\.xml$/.exec(page);
  if (!match) return new Response("Not found", { status: 404 });
  try {
    const entries = sitemapChunk(
      await getPublishedSitemap(),
      Number(match[1]),
    );
    if (!entries.length)
      return new Response("Not found", {
        status: 404,
        headers: { "Cache-Control": "no-store" },
      });
    return new Response(sitemapXml(entries), {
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
