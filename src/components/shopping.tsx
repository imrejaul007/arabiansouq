import Link from "next/link";
import type { Locale } from "@/lib/catalog";
import { cities, ceilings, briefs, sets } from "@/lib/shopping";
import { text } from "@/lib/site";
export function ShoppingLinks({
  locale,
  ready,
}: {
  locale: Locale;
  ready: boolean;
}) {
  const t = (en: string, ar: string) => text(locale, en, ar);
  return (
    <section className="container discovery">
      <div>
        <p className="eyebrow">{t("Choose a gift", "اختيار الهدية")}</p>
        <h2>{t("Who is it for?", "لمن الهدية؟")}</h2>
        <div className="choices">
          {[
            ["for-mother", "Mother", "الأم"],
            ["for-father", "Father", "الأب"],
            ["for-sister", "Sister", "الأخت"],
            ["for-wife", "Wife", "الزوجة"],
            ["for-husband", "Husband", "الزوج"],
            ["for-family", "Family", "العائلة"],
            ["birthday", "Birthday", "عيد ميلاد"],
            ["graduation", "Graduation", "تخرّج"],
          ].map(([slug, en, ar]) => (
            <Link key={slug} href={`/${locale}/gifts/${slug}`}>
              {t(en, ar)}
            </Link>
          ))}
        </div>
      </div>
      <div>
        <p className="eyebrow">{t("Budget in AED", "الميزانية بالدرهم")}</p>
        <h2>
          {ready
            ? t("Browse by price", "تسوّق حسب السعر")
            : t("Request ideas within budget", "اطلب اقتراحات حسب الميزانية")}
        </h2>
        <div className="choices">
          {ceilings.map((n) => (
            <Link key={n} href={`/${locale}/gifts/under-${n}-aed`}>
              {t("Under ", "أقل من ")}
              {n}
            </Link>
          ))}
        </div>
      </div>
      <div className="wide choices">
        {[
          ["gift-builder", "Design a gift", "نسّق هدية"],
          ["locations", "Plan by city", "اختر المدينة"],
          ["corporate-gifting", "Corporate gifts", "هدايا الشركات"],
          ["delivery", "Delivery details", "معلومات التوصيل"],
        ].map(([slug, en, ar]) => (
          <Link key={slug} href={`/${locale}/${slug}`}>
            {t(en, ar)}
          </Link>
        ))}
      </div>
    </section>
  );
}
export function Ideas({
  locale,
  business = false,
}: {
  locale: Locale;
  business?: boolean;
}) {
  const t = (en: string, ar: string) => text(locale, en, ar);
  return (
    <section className="ideas">
      <h2>
        {business
          ? t("Plan a company gift", "خطّط لهدايا شركتك")
          : t("Start with a combination", "ابدأ بتنسيق هدية")}
      </h2>
      <p>
        {t(
          "Choose an idea to prepare an editable enquiry. Contents, personalisation, costs and delivery need confirmation.",
          "اختر فكرة لتجهيز استفسار يمكنك تعديله. نؤكّد المحتويات والتخصيص والتكلفة والتوصيل بعد المراجعة.",
        )}
      </p>
      <div>
        {(business ? briefs : sets).map(([id, en, ar, e, a]) => (
          <Link
            key={id}
            href={`/${locale}/${business ? "corporate-gifting" : "gift-builder"}?idea=${id}#gift-enquiry`}
          >
            <strong>{t(en, ar)}</strong>
            <span>{t(e, a)}</span>
            <u>{t("Prepare enquiry", "جهّز الاستفسار")}</u>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function CityLinks({ locale }: { locale: Locale }) {
  return (
    <div className="choices">
      {cities.map(([slug, en, ar]) => (
        <Link key={slug} href={`/${locale}/locations/${slug}`}>
          {text(locale, en, ar)}
        </Link>
      ))}
    </div>
  );
}
