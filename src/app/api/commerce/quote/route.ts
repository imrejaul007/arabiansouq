import { after } from "next/server";
import {
  COMMERCE_HEADERS,
  commerceErrorResponse,
  protectCommerceMutation,
  readBoundedJson,
} from "@/lib/commerce/http";
import { parseQuoteInput } from "@/lib/commerce/validation";
import { checkoutConfiguration } from "@/lib/commerce/settings";
import { readQuote, signQuote } from "@/lib/commerce/quote";
import { reconcilePendingOrders } from "@/lib/commerce/orders";
import { CommerceError } from "@/lib/commerce/errors";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
export async function POST(request: Request) {
  try {
    await protectCommerceMutation(request, "quote", 60);
    const input = parseQuoteInput(await readBoundedJson(request));
    if (!(await checkoutConfiguration()).checkoutEnabled)
      throw new CommerceError("CHECKOUT_DISABLED");
    after(async () => {
      await reconcilePendingOrders(2).catch(() => undefined);
    });
    const quote = await readQuote(input);
    return Response.json(
      {
        quote,
        quoteToken: signQuote(quote, process.env.CHECKOUT_ACCESS_SECRET || ""),
      },
      { headers: COMMERCE_HEADERS },
    );
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
