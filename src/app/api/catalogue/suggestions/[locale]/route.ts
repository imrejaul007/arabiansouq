import { isLocale } from "@/lib/i18n";
import { getCatalogPage } from "@/lib/store-catalog";
import {
  retailSearchQuery,
  retailSuggestions,
} from "@/lib/retail-merchandising";
import { commerceErrorResponse } from "@/lib/commerce/http";
import { CommerceError } from "@/lib/commerce/errors";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  try {
    const { locale } = await params;
    const terms = new URL(request.url).searchParams.getAll("q");
    if (!isLocale(locale) || terms.length > 1 || (terms[0]?.length ?? 0) > 200)
      throw new CommerceError("INVALID_INPUT");
    const query = retailSearchQuery(terms[0] ?? "");
    const products = query
      ? (
          await getCatalogPage({
            locale,
            first: 5,
            query,
            includeEnquiries: true,
            includeSamples: false,
          })
        ).products
      : [];
    return Response.json(
      { products: retailSuggestions(products, locale) },
      {
        headers: {
          "Cache-Control": "public, max-age=0, s-maxage=30",
          "X-Robots-Tag": "noindex",
          "Content-Language": locale,
        },
      },
    );
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
