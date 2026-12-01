import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localize } from "@/lib/catalog";
import { getInfoPage, infoSlugs } from "@/lib/policies";
import { pageMetadata, text } from "@/lib/site";

type Props = { params: Promise<{ locale: string; info: string }> };

function verifiedSupportEmail(): string | null {
  const value = process.env.SUPPORT_EMAIL?.trim();
  if (
    !value ||
    value.length > 254 ||
    !/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value) ||
    value.includes("..")
  )
    return null;
  return value;
}

export function generateStaticParams() {
  return ["ar", "en"].flatMap((locale) =>
    infoSlugs.map((info) => ({ locale, info })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, info } = await params;
  const page = getInfoPage(info);
  if (!isLocale(locale) || !page) return {};
  return pageMetadata(
    locale,
    localize(page.title, locale),
    localize(page.intro, locale),
    `/${page.slug}`,
  );
}

export default async function InformationPage({ params }: Props) {
  const { locale, info } = await params;
  const page = getInfoPage(info);
  if (!isLocale(locale) || !page) notFound();
  const email =
    info === "contact" || info === "corporate-gifting"
      ? verifiedSupportEmail()
      : null;

  return (
    <article className="container prose-page">
      <header className="page-intro">
        <p className="eyebrow">{localize(page.eyebrow, locale)}</p>
        <h1>{localize(page.title, locale)}</h1>
        <p>{localize(page.intro, locale)}</p>
      </header>
      {email && (
        <section className="prose-card" aria-labelledby="contact-email-heading">
          <h2 id="contact-email-heading">
            {text(locale, "Write to us", "اكتب إلينا")}
          </h2>
          <p>
            {text(
              locale,
              "For collection and gifting enquiries, use our published contact address.",
              "لاستفسارات المجموعة والهدايا، يمكنك استخدام عنوان التواصل المنشور.",
            )}
          </p>
          <a className="text-link" href={`mailto:${encodeURIComponent(email)}`}>
            <bdi>{email}</bdi>
          </a>
        </section>
      )}
      {page.sections.map((section, index) => (
        <section
          key={section.heading.en}
          aria-labelledby={`info-section-${index}`}
        >
          <h2 id={`info-section-${index}`}>
            {localize(section.heading, locale)}
          </h2>
          {section.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{localize(paragraph, locale)}</p>
          ))}
        </section>
      ))}
      {page.links.length > 0 && (
        <nav
          className="prose-card"
          aria-label={text(locale, "Related pages", "صفحات ذات صلة")}
        >
          <p className="eyebrow">
            {text(locale, "A LITTLE MORE TO EXPLORE", "المزيد للاستكشاف")}
          </p>
          <ul>
            {page.links.map((link) => (
              <li key={link.href}>
                <Link className="text-link" href={`/${locale}${link.href}`}>
                  {localize(link.label, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  );
}
