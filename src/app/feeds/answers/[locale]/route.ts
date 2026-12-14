import { answerFeed } from "@/lib/public-answers";
import { getSiteUrl, launchReady } from "@/lib/site";
import { isLocale } from "@/lib/i18n";
export const dynamic = "force-dynamic";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  const headers = { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" };
  if (!isLocale(locale) || !launchReady())
    return new Response(null, { status: 404, headers });
  return Response.json(answerFeed(getSiteUrl(), locale), {
    headers: {
      ...headers,
      "Content-Language": locale,
      "Cache-Control": "public, max-age=300, s-maxage=900",
    },
  });
}
