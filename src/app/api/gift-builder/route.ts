import { builderCategories, builderPage } from "@/lib/builder-page";
import { isLocale } from "@/lib/catalog";
import { isStoreIndexable } from "@/lib/site-indexing";
import { CommerceError } from "@/lib/commerce/errors";
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const locale = q.get("locale") || "",
    category = q.get("category") || "",
    after = q.get("after") || "";
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex",
  };
  if (
    !isLocale(locale) ||
    !builderCategories.includes(category) ||
    !/^[-_a-zA-Z0-9]{1,4096}$/.test(after)
  )
    return new Response(null, { status: 400, headers });
  if (!(await isStoreIndexable()))
    return new Response(null, { status: 404, headers });
  try {
    return Response.json(await builderPage(locale, category, after), {
      headers,
    });
  } catch (error) {
    return new Response(null, {
      status: error instanceof CommerceError ? 400 : 503,
      headers,
    });
  }
}
