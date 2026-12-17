import type { Locale } from "./i18n";
import { briefLabels } from "./gift-services";

export function chatNumber(value?: string) {
  return value && /^\+[1-9]\d{7,14}$/.test(value) ? value.slice(1) : undefined;
}

export function chatLink(phone: string | undefined, lines: string[]) {
  if (!phone || !/^[1-9]\d{7,14}$/.test(phone)) return;
  return (
    "https://wa.me/" +
    phone +
    "?text=" +
    encodeURIComponent(lines.filter(Boolean).join("\n").toWellFormed())
  );
}

// Only include the fields described by the customer's WhatsApp action.
export function briefChat(
  phone: string,
  locale: Locale,
  topic: string,
  form: FormData,
  pack: boolean,
) {
  const ar = locale === "ar";
  const read = (key: string) => String(form.get(key) ?? "").trim();
  const order = pack && read("intent") === "order";
  return chatLink(phone, [
    order
      ? ar
        ? "أود طلب هذه القطعة. يرجى تأكيد التوفر والسعر والتوصيل."
        : "I would like to order this item. Please confirm availability, price and delivery."
      : ar
        ? "لدي استفسار حول"
        : "I have an enquiry about",
    topic,
    ...Object.entries(briefLabels).map(([key, label]) =>
      read(key)
        ? (pack && key === "quantity"
            ? ar
              ? "الكمية"
              : "Quantity"
            : label[locale]) +
          " · " +
          read(key)
        : "",
    ),
    read("message"),
  ]);
}

export function selectionChats(
  phone: string | undefined,
  locale: Locale,
  lines: string[],
) {
  if (!phone || !lines.length) return [];
  const intro =
    locale === "ar"
      ? "يرجى تأكيد توفّر هذه القطع وأسعارها وتكلفة التوصيل."
      : "Please confirm availability, prices and delivery for these pieces.";
  const groups: string[][] = [];
  for (const line of lines) {
    const current = groups.at(-1);
    if (
      !current ||
      (chatLink(phone, [intro, ...current, line])?.length ?? Infinity) > 1850
    )
      groups.push([line]);
    else current.push(line);
  }
  return groups
    .map((group) => ({
      href: chatLink(phone, [intro, ...group]),
      lines: group,
    }))
    .filter((group) => group.href);
}

// Replace only the original launch notice. Preserve any later merchant wording.
export function orderingFaq(body: string, locale: Locale, enabled: boolean) {
  const ar = locale === "ar";
  const legacy = ar
    ? "هل يمكن إتمام طلب مدفوع الآن؟ يعمل السوق العربي على تجهيز المنتجات الفعلية، ولا يزال الدفع مغلقاً إلى حين اعتماد المخزون وسياسات المتجر ورسوم التوصيل واختبار مزود الدفع. منتجات المعاينة أو المنتجات التي لا تتوفر منها كمية ليست عروض شراء قابلة للدفع."
    : "Can I place a paid order now? Arabian SouQ is preparing its live assortment. The public checkout remains disabled until actual available inventory, seller policies, delivery fees and processor verification are complete. A preview product or a zero-stock listing is not a payable offer.";
  if (body !== legacy && !body.startsWith(legacy + "\n\n")) return body;
  const answer = enabled
    ? ar
      ? "هل يمكن إتمام طلب مدفوع الآن؟ نعم، للخيارات المتوفرة وعناوين التوصيل المدعومة. راجع الإجمالي قبل الدفع. لا يمكن شراء تصاميم المعاينة."
      : "Can I place a paid order now? Yes, for available options and supported delivery addresses. Review the total before paying. Design previews cannot be purchased."
    : ar
      ? "هل يمكن إتمام طلب مدفوع الآن؟ الدفع الإلكتروني مغلق حالياً. يمكنك طلب تأكيد السعر والتوفر من صفحة المنتج. الطلب المبدئي لا يحجز المخزون."
      : "Can I place a paid order now? Online payment is closed. Request a price and availability check from the product page. An enquiry does not reserve stock.";
  return answer + body.slice(legacy.length);
}
