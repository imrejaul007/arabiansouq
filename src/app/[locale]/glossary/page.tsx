import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { buyingTerms } from "@/lib/buying-terms";
import { getSiteUrl, pageMetadata, text, safeJsonLd } from "@/lib/site";
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(
    locale,
    text(
      locale,
      "Arabian gift glossary | Oud, bakhoor, attar and dress",
      "دليل مصطلحات الهدايا والعود والبخور والأزياء",
    ),
    text(
      locale,
      "Learn the Arabic and English names for Arabian gifts, what each term means and which details to check before buying.",
      "تعرّف على أسماء الهدايا بالعربية والإنجليزية ومعانيها والتفاصيل التي تستحق السؤال عنها قبل الشراء.",
    ),
    "/glossary",
  );
}
export default async function Glossary({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const url = getSiteUrl() + "/" + locale + "/glossary";
  const name = text(
    locale,
    "Arabian gift glossary",
    "دليل مصطلحات الهدايا العربية",
  );
  const terms = buyingTerms.map(([id, en, ar, e, a, path]) => ({
    "@type": "DefinedTerm",
    "@id": url + "#" + id,
    name: text(locale, en, ar),
    alternateName: text(locale, ar, en),
    description: text(locale, e, a),
    url: url + "#" + id,
    subjectOf: getSiteUrl() + "/" + locale + "/" + path,
  }));
  return (
    <article className="container prose-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd({
            "@context": "https://schema.org",
            "@type": "DefinedTermSet",
            "@id": url,
            url,
            name,
            inLanguage: locale,
            hasDefinedTerm: terms,
          }),
        }}
      />
      <Link href={"/" + locale + "/gift-buying"}>
        {text(locale, "Gift buying guides", "أدلة شراء الهدايا")}
      </Link>
      <h1>{name}</h1>
      <p>
        {text(
          locale,
          "Choosing between oud chips and oil, or checking a garment size? Pick a term for its meaning in both languages and a question to ask the seller.",
          "محتار بين خشب العود ودهن العود أو تبي تتأكّد من المقاس؟ اختر المصطلح لمعرفة اسمه باللغتين والتفاصيل اللي تسأل عنها قبل الشراء.",
        )}
      </p>
      <nav aria-label={name}>
        <ul>
          {terms.map((t, i) => (
            <li key={t.url}>
              <a href={"#" + buyingTerms[i][0]}>{t.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      {terms.map((t, i) => (
        <section key={t.url} id={buyingTerms[i][0]}>
          <h2>
            {t.name} ·{" "}
            <bdi lang={locale === "ar" ? "en" : "ar"}>{t.alternateName}</bdi>
          </h2>
          <p>{t.description}</p>
          <Link
            className="text-link"
            href={"/" + locale + "/" + buyingTerms[i][5]}
          >
            {text(locale, "Buying guide for ", "دليل الشراء بخصوص ")}
            {t.name}
          </Link>
        </section>
      ))}
    </article>
  );
}
