import Link from "next/link";
import { CountryShopping } from "@/components/country-shopping";
import { notFound } from "next/navigation";
import { formatPrice, isLocale } from "@/lib/catalog";
import {
  activeMarkets,
  destinationOptions,
  marketName,
  marketPath,
  details,
} from "@/lib/international-coverage";
import { getSiteUrl, pageMetadata, safeJsonLd, text } from "@/lib/site";
type Props = { params: Promise<{ locale: string; destination?: string[] }> };
async function resolve(params: Props["params"]) {
  const { locale, destination = [] } = await params;
  if (!isLocale(locale) || destination.length > 1) notFound();
  const markets = await activeMarkets();
  const market = markets.find(
    (m) => m.country.toLowerCase() === destination[0],
  );
  if (destination.length && !market) notFound();
  const t = (en: string, ar: string) => text(locale, en, ar);
  const name = market ? marketName(market.country, locale) : "";
  const path = market ? marketPath(market.country) : "/international";
  const title = market
    ? t("Arabian gift delivery to " + name, "توصيل الهدايا العربية إلى " + name)
    : t(
        "Arabian fragrance, oud and gift shopping by country",
        "دليل التسوق حسب البلد للعطور والعود والهدايا العربية",
      );
  const description = market
    ? t(
        "Check eligible gifts, the AED delivery fee, timing, duties and returns for " +
          name +
          ".",
        "راجع الهدايا المشمولة ورسوم التوصيل بالدرهم والمدة والرسوم الجمركية والاسترجاع في " +
          name +
          ".",
      )
    : t(
        "Compare Arabian perfumes, oud, bakhoor, clothing and gifts by destination. Check availability, costs and shipping eligibility before ordering.",
        "قارن العطور العربية والعود والبخور والملابس والهدايا حسب الوجهة. تحقق من التوفر والتكلفة وإمكانية الشحن قبل الطلب.",
      );
  return { locale, markets, market, t, path, title, description };
}
export async function generateMetadata({ params }: Props) {
  const { locale, title, description, path } = await resolve(params);
  return pageMetadata(locale, title, description, path);
}
export default async function International({ params }: Props) {
  const { locale, markets, market, t, path, title, description } =
    await resolve(params);
  const root = "/" + locale;
  const labels = {
    eligibility: t("Eligible items and areas", "المنتجات والمناطق المشمولة"),
    timing: t("Dispatch and arrival", "الإرسال والوصول"),
    duties: t("Duties and additional costs", "الجمارك والتكاليف الإضافية"),
    returns: t("Returns from this destination", "الإرجاع من هذه الوجهة"),
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: getSiteUrl() + root + path,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": getSiteUrl() + "#website" },
  };
  return (
    <article className="container page-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
      <header className="page-intro">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      {market ? (
        <section className="prose-card">
          <h2>{t("Delivery fee", "رسوم التوصيل")}</h2>
          <p>{formatPrice(market.feeMinor / 100, locale)}</p>
          <p>
            {t(
              "Checkout uses UAE dirhams. Confirm the exact pieces and address before paying. Your bank may apply conversion charges.",
              "الدفع بالدرهم الإماراتي. تأكد من القطع والعنوان قبل الدفع. قد يفرض البنك رسوم تحويل العملة.",
            )}
          </p>
          {details.map((k) => (
            <div key={k}>
              <h2>{labels[k]}</h2>
              <p>{market[k][locale]}</p>
            </div>
          ))}
          <p>
            {t("Coverage review due by", "موعد مراجعة التغطية في أو قبل")}{" "}
            <time dateTime={market.until}>{market.until}</time>
          </p>
          <Link className="text-link" href={root + "/international"}>
            {t("Other destinations", "وجهات أخرى")}
          </Link>
        </section>
      ) : (
        <>
          <section className="prose-card">
            <h2>
              {t(
                "Ordering abroad for someone in the UAE",
                "طلب هدية من الخارج لشخص داخل الإمارات",
              )}
            </h2>
            <p>
              {t(
                "Use the recipient’s emirate and district to check delivery. For a hotel, confirm reception hours and the name on the booking. Ask whether your payment method is accepted, who receives the invoice and whether a gift message fits in the box.",
                "تحقّق من التوصيل حسب الإمارة والمنطقة. للفندق، تأكّد من أوقات الاستقبال والاسم المسجّل في الحجز. اسأل عن قبول وسيلة الدفع ومن يستلم الفاتورة وإمكانية إضافة بطاقة داخل العلبة.",
              )}
            </p>
            <p>
              <Link
                className="text-link"
                href={root + "/gifts/sending-a-gift-from-abroad"}
              >
                {t("Plan a surprise from abroad", "تنسيق مفاجأة من الخارج")}
              </Link>
            </p>
            <Link className="text-link" href={root + "/locations"}>
              {t("Check UAE destinations", "راجع الوجهات داخل الإمارات")}
            </Link>
          </section>
          <section className="prose-card">
            <h2>
              {t(
                "Sending a parcel outside the UAE",
                "إرسال طرد إلى خارج الإمارات",
              )}
            </h2>
            <p>
              {t(
                "List each item separately when asking for a quote. A box containing perfume spray, oud wood and clothing may have different delivery options from clothing alone. Ask who pays import costs and what happens if the recipient needs a different size.",
                "اذكر كل قطعة عند طلب عرض السعر. قد تختلف خيارات شحن علبة فيها عطر بخاخ وخشب عود وملابس عن شحن الملابس وحدها. اسأل من يتحمل رسوم الاستيراد وكيف يمكن استبدال المقاس.",
              )}
            </p>
            {markets.length ? (
              <ul>
                {markets.map((m) => (
                  <li key={m.country}>
                    <Link
                      className="text-link"
                      href={root + marketPath(m.country)}
                    >
                      {marketName(m.country, locale)} ·{" "}
                      {formatPrice(m.feeMinor / 100, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                {t(
                  "No overseas delivery terms are currently published. Ask about your destination before arranging a gift.",
                  "لا توجد حالياً شروط منشورة للتوصيل خارج الإمارات. استفسر عن وجهتك قبل ترتيب الهدية.",
                )}
              </p>
            )}
          </section>
        </>
      )}
      <CountryShopping locale={locale} country={market?.country} />
      <div className="prose-card">
        <h2>{t("Check a gift destination", "استفسر عن وجهة الهدية")}</h2>
        <p>
          {t(
            "Choose where the gift will arrive. This prepares an editable question. A country in this list does not guarantee delivery. Add the city, items and date on the next page.",
            "اختر وجهة وصول الهدية لتجهيز سؤال يمكنك تعديله. ظهور الدولة في القائمة لا يضمن التوصيل. أضف المدينة والقطع والتاريخ في الصفحة التالية.",
          )}
        </p>
        <form
          className="destination-question"
          action={root + "/contact#gift-enquiry"}
          method="get"
        >
          <input type="hidden" name="topic" value="gift-advice" />
          <label htmlFor="gift-country">
            {t("Recipient country or territory", "دولة المستلم أو منطقته")}
          </label>
          <select
            id="gift-country"
            name="destination"
            defaultValue={market?.country ?? ""}
            required
          >
            <option value="" disabled>
              {t("Select a destination", "اختر الوجهة")}
            </option>
            {destinationOptions(locale).map((o) => (
              <option key={o.country} value={o.country}>
                {o.name}
              </option>
            ))}
          </select>
          <button className="button dark" type="submit">
            {t("Prepare my enquiry", "جهّز استفساري")}
          </button>
        </form>
        <p>
          <Link className="text-link" href={root + "/delivery"}>
            {t("Delivery information", "معلومات التوصيل")}
          </Link>
        </p>
        <Link className="text-link" href={root + "/gifts"}>
          {t("Explore gift ideas", "استكشف أفكار الهدايا")}
        </Link>
      </div>
    </article>
  );
}
