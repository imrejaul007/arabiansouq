import Link from "next/link";
import { checkoutDetails } from "@/lib/commerce/settings";
import { chatNumber } from "@/lib/enquiry-chat";
import type { Locale } from "@/lib/i18n";

export async function OrderingHelp({
  locale,
  page,
}: {
  locale: Locale;
  page?: string;
}) {
  const ar = locale === "ar";
  const {
    configuration: { checkoutEnabled },
    settings,
  } = await checkoutDetails();
  const phone = chatNumber(process.env.PUBLIC_WHATSAPP_NUMBER);
  return (
    <aside
      className="preview-note ordering-guide"
      aria-label={ar ? "طريقة الطلب" : "How to order"}
    >
      <strong>
        {checkoutEnabled
          ? ar
            ? "الطلب عبر الموقع"
            : "Online ordering"
          : ar
            ? "اطلب تأكيد التوفر"
            : "Request availability"}
      </strong>
      <p>
        {checkoutEnabled
          ? ar
            ? "اختر مقاساً أو وزناً متوفراً وتحقق من التوصيل والإجمالي قبل الدفع."
            : "Choose an available option and check the delivery charge and total before paying."
          : ar
            ? "الدفع عبر الموقع غير متاح حالياً. أرسل اسم القطعة والمقاس أو الوزن والكمية ومدينة التوصيل لتأكيد السعر والتوفر. الاستفسار لا يحجز القطعة."
            : "Online payment is closed. Send the item, size or weight, quantity and delivery city for a price and availability check. A request does not reserve stock."}
      </p>
      {page === "delivery" && checkoutEnabled && settings && (
        <div>
          <h2>{ar ? "رسوم التوصيل الأساسية" : "Base delivery fees"}</h2>
          <p>
            {ar
              ? "تحقق من العنوان والضرائب والإجمالي عند الدفع."
              : "Check your exact address, taxes and final total at checkout."}
          </p>
          <ul>
            {settings.shippingZones.map((zone) => (
              <li key={zone.country}>
                {new Intl.DisplayNames([locale], { type: "region" }).of(
                  zone.country,
                )}{" "}
                ·{" "}
                <bdi>
                  {new Intl.NumberFormat(locale, {
                    style: "currency",
                    currency: "AED",
                  }).format(zone.feeMinor / 100)}
                </bdi>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="choices">
        {phone && (
          <a
            href={"https://wa.me/" + phone}
            target="_blank"
            rel="noreferrer"
            data-track="ordering-help"
          >
            {ar ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
          </a>
        )}
        <Link
          href={
            page === "contact" || page === "corporate-gifting"
              ? "#gift-enquiry"
              : `/${locale}/contact?topic=gift-advice#gift-enquiry`
          }
        >
          {ar ? "أرسل استفساراً" : "Send an enquiry"}
        </Link>
        <Link href={`/${locale}/wishlist`}>
          {ar ? "مفضلاتي" : "My favourites"}
        </Link>
      </div>
    </aside>
  );
}
