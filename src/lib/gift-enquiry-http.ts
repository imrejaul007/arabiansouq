import "server-only";
import { CommerceError } from "./commerce/errors";
import { assertSameOrigin } from "./commerce/validation";
import {
  COMMERCE_HEADERS,
  configuredOrigins,
  getBuyerContext,
  readBoundedText,
} from "./commerce/http";
import { parseGiftEnquiry, saveGiftEnquiry } from "./gift-enquiries";
import { getGiftEnquiryTopic } from "./gift-enquiry-topics";

const headers = {
  ...COMMERCE_HEADERS,
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
};
const errors = {
  400: [
    "Please check the email address and gift enquiry details.",
    "يرجى التحقق من البريد الإلكتروني وتفاصيل الاستفسار.",
  ],
  403: [
    "Please open the gift enquiry form to send your question.",
    "يرجى فتح نموذج الاستفسار عن الهدايا لإرسال سؤالك.",
  ],
  409: [
    "The earlier enquiry was received. Open the form again to send a different enquiry.",
    "استلمنا الاستفسار السابق. افتح النموذج مجدداً لإرسال استفسار مختلف.",
  ],
  413: [
    "Your message is too long. Please shorten it and try again.",
    "الرسالة طويلة. يرجى اختصارها والمحاولة مجدداً.",
  ],
  415: [
    "Please use the gift enquiry form.",
    "يرجى استخدام نموذج الاستفسار عن الهدايا.",
  ],
  429: [
    "Please wait a few minutes before sending another enquiry.",
    "يرجى الانتظار بضع دقائق قبل إرسال استفسار آخر.",
  ],
  503: [
    "We could not confirm receipt. Please try again later.",
    "تعذّر تأكيد استلام الاستفسار. يرجى المحاولة لاحقاً.",
  ],
} as const;

const formType = "application/x-www-form-urlencoded";
function formFields(body: string) {
  const input: Record<string, string> = Object.create(null);
  for (const [key, value] of new URLSearchParams(body)) {
    if (Object.hasOwn(input, key)) throw new CommerceError("INVALID_INPUT");
    input[key] = value;
  }
  return input;
}

export async function handleGiftEnquiry(
  request: Request,
  save = saveGiftEnquiry,
) {
  const isForm =
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() ===
    formType;
  let language: "en" | "ar" = request.headers
    .get("accept-language")
    ?.toLowerCase()
    .startsWith("ar")
    ? "ar"
    : "en";
  let topic: ReturnType<typeof getGiftEnquiryTopic>;
  function error(status: keyof typeof errors, retryAfter?: number) {
    const responseHeaders = {
      ...headers,
      ...(retryAfter ? { "Retry-After": String(retryAfter) } : {}),
    };
    const copy = errors[status][language === "ar" ? 1 : 0];
    if (!isForm)
      return Response.json(
        { error: copy },
        { status, headers: responseHeaders },
      );
    const back = topic
      ? `/${language}${topic.path}#gift-enquiry`
      : `/${language}/gifts`;
    const label = language === "ar" ? "العودة إلى الهدايا" : "Back to gifts";
    return new Response(
      `<!doctype html><html lang="${language}" dir="${language === "ar" ? "rtl" : "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${copy}</title></head><body><main><h1>${copy}</h1><p><a href="${back}">${label}</a></p></main></body></html>`,
      {
        status,
        headers: {
          ...responseHeaders,
          "Content-Type": "text/html; charset=utf-8",
          "Content-Security-Policy":
            "default-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
        },
      },
    );
  }

  try {
    assertSameOrigin(request, configuredOrigins(process.env));
    const raw = await readBoundedText(
      request,
      24_576,
      isForm ? formType : "application/json",
    );
    let data: unknown;
    try {
      if (isForm) decodeURIComponent(raw.replace(/\+/g, " "));
      data = isForm ? formFields(raw) : JSON.parse(raw);
    } catch {
      return error(400);
    }
    if (data && typeof data === "object") {
      if ("locale" in data && (data.locale === "ar" || data.locale === "en"))
        language = data.locale;
      topic = getGiftEnquiryTopic(data);
    }
    const input = parseGiftEnquiry(data);
    if (!input || !topic) return error(400);
    const outcome = await save(
      input,
      getBuyerContext(request).buyerIp || "local",
    );
    if (outcome.status === "invalid") {
      topic = undefined;
      return error(400);
    }
    if (outcome.status === "limited") return error(429, outcome.retryAfter);
    if (outcome.status === "conflict") return error(409);
    if (isForm) {
      const location = new URL(
        `/${input.locale}${topic.path}`,
        request.headers.get("origin")!,
      );
      location.searchParams.set("enquiry", "received");
      location.hash = "gift-enquiry";
      return new Response(null, {
        status: 303,
        headers: {
          ...headers,
          Location: location.href,
        },
      });
    }
    return Response.json({ received: true }, { headers });
  } catch (cause) {
    if (cause instanceof CommerceError) {
      if (cause.code === "INVALID_ORIGIN") return error(403);
      if (cause.code === "BODY_TOO_LARGE") return error(413);
      if (cause.code === "UNSUPPORTED_CONTENT_TYPE") return error(415);
      if (cause.code === "INVALID_INPUT") return error(400);
    }
    return error(503, 60);
  }
}
