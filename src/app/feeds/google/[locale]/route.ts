import { googleFeedResponse } from "@/lib/google-feed";
import { getGoogleMerchantFeed } from "@/lib/merchant-feed";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
): Promise<Response> {
  const { locale } = await params;
  return googleFeedResponse(locale, getGoogleMerchantFeed);
}
