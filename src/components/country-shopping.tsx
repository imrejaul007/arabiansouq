import Link from "next/link";
import { categories, type Locale } from "@/lib/catalog";
import countryShopping from "@/lib/content/country-shopping.json";

export function CountryShopping({
  locale,
  country,
}: {
  locale: Locale;
  country?: string;
}) {
  const entries = country
    ? countryShopping.filter((entry) => entry.country === country)
    : countryShopping;
  if (!entries.length) return null;
  const ar = locale === "ar";
  const names = new Intl.DisplayNames([locale], { type: "region" });
  return (
    <section className="prose-card" aria-labelledby="country-shopping-heading">
      <h2 id="country-shopping-heading">
        {ar
          ? "دليل اختيار العطور والعود والهدايا حسب البلد"
          : "Choosing Arabian fragrance, oud and gifts by country"}
      </h2>
      <p>
        {ar
          ? "أمثلة على ما قد يبحث عنه المتسوقون ونصائح للمقارنة قبل الشراء. هذا دليل اختيار وليس تأكيداً للتوصيل أو توفر المنتجات في أي بلد."
          : "Examples of shopping questions and practical comparisons before ordering. This is buying guidance, not a promise of delivery or product availability in any country."}
      </p>
      {entries.map((entry) => {
        const rtl = entry.language === "ar" || entry.language === "ur";
        const contact = "/" + locale + "/contact";
        const query = "?topic=gift-advice&destination=" + entry.country;
        const collection = "/" + locale + "/collections/";
        return (
          <div
            key={entry.country}
            id={"shopping-" + entry.country.toLowerCase()}
          >
            <h3>{names.of(entry.country) ?? entry.country}</h3>
            <p lang={entry.language} dir={rtl ? "rtl" : "ltr"}>
              {entry.terms}
            </p>
            {!ar && entry.language !== "en" && <p>{entry.questions}</p>}
            <p>{entry[locale]}</p>
            <ul>
              {categories
                .filter((category) => entry.categories.includes(category.id))
                .map((category) => (
                  <li key={category.id}>
                    <Link className="text-link" href={collection + category.id}>
                      {category.name[locale]}
                    </Link>
                  </li>
                ))}
            </ul>
            <Link
              className="text-link"
              href={contact + query + "#gift-enquiry"}
            >
              {ar ? "استفسر عن الوجهة" : "Ask about this destination"}
            </Link>
          </div>
        );
      })}
    </section>
  );
}
