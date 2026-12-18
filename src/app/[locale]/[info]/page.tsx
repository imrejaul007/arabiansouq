import { orderingFaq } from "@/lib/enquiry-chat";
import { checkoutConfiguration } from "@/lib/commerce/settings";
import { destinationQuestion } from "@/lib/international-coverage";
import { GiftAllowance } from "@/components/gift-allowance";
import { getStoreProduct } from "@/lib/store-catalog";
import { Ideas } from "@/components/shopping";
import { getGiftEvidenceBrief } from "@/lib/content/gift-evidence-briefs";
import { searchGiftBrief } from "@/lib/gift-search-enquiry";
import { briefText } from "@/lib/shopping";
import { parseGiftPreferences } from "@/lib/gifting";
import { finderEnquiryMessage } from "@/lib/gift-services";
import { GiftEnquiry } from "@/components/gift-enquiry";
import { OrderingHelp } from "@/components/ordering-help";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localize } from "@/lib/catalog";
import { getInfoPage, infoSlugs } from "@/lib/policies";
import { pageMetadata, text } from "@/lib/site";
import { getPublishedInfoPage } from "@/lib/content-store";

type Props = {
  params: Promise<{ locale: string; info: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const dynamic = "force-dynamic";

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

async function publicInfo(slug: Parameters<typeof getPublishedInfoPage>[0]) {
  const page = await getPublishedInfoPage(slug, { strict: true });
  if (!page || slug !== "faq") return page;
  const { checkoutEnabled } = await checkoutConfiguration();
  return {
    ...page,
    body: {
      en: orderingFaq(page.body.en, "en", checkoutEnabled),
      ar: orderingFaq(page.body.ar, "ar", checkoutEnabled),
    },
  };
}

export function generateStaticParams() {
  return ["ar", "en"].flatMap((locale) =>
    infoSlugs.map((info) => ({ locale, info })),
  );
}

export async function generateMetadata({ params, searchParams }: Props) {
  const { locale, info } = await params;
  const page = getInfoPage(info);
  if (!isLocale(locale) || !page) return {};
  const published = await publicInfo(page.slug);
  const metadata = pageMetadata(
    locale,
    localize(published?.title ?? page.title, locale),
    published
      ? localize(published.body, locale).replace(/\s+/g, " ").slice(0, 160)
      : localize(page.intro, locale),
    `/${page.slug}`,
  );
  const contextual =
    (info === "corporate-gifting" || info === "contact") &&
    Object.keys(await searchParams).length > 0;
  return published && !contextual
    ? metadata
    : { ...metadata, robots: { index: false, follow: true } };
}

export default async function InformationPage({ params, searchParams }: Props) {
  const { locale, info } = await params;
  const page = getInfoPage(info);
  if (!isLocale(locale) || !page) notFound();
  const published = await publicInfo(page.slug);
  const search = await searchParams;
  const evidence =
    info === "contact" && search.topic === "gift-advice"
      ? getGiftEvidenceBrief(search.question)
      : undefined;
  const personal = searchGiftBrief(locale, search);
  const piece =
    info === "contact" &&
    search.topic === "gift-advice" &&
    typeof search.piece === "string"
      ? await getStoreProduct(search.piece, locale)
      : null;
  const option = piece?.variants.find((v) => v.id === search.option);
  const pack =
    piece &&
    (!piece.sample || piece.enquiryListing) &&
    option &&
    piece.slug.length <= 78
      ? {
          slug: piece.slug + "-" + option.id,
          title: [piece.name[locale], option.label[locale]].join(" · "),
        }
      : undefined;
  const productQuestion =
    piece && (!piece.sample || piece.enquiryListing)
      ? [
          text(locale, "Please check availability", "يرجى تأكيد التوفر"),
          piece.name[locale],
          option?.label[locale],
          piece.sample ? undefined : option?.sku,
          piece.sample ? undefined : piece.slug,
        ]
          .filter(Boolean)
          .join(" · ")
      : "";
  const email =
    info === "contact" || info === "corporate-gifting"
      ? verifiedSupportEmail()
      : null;

  return (
    <article className="container prose-page">
      <header className="page-intro">
        <p className="eyebrow">{localize(page.eyebrow, locale)}</p>
        <h1>{localize(published?.title ?? page.title, locale)}</h1>
        {!published && <p>{localize(page.intro, locale)}</p>}
      </header>
      {["faq", "delivery", "returns", "contact", "corporate-gifting"].includes(
        info,
      ) && <OrderingHelp page={info} locale={locale} />}
      {info === "faq" && (
        <nav
          className="retail-shopping-links"
          aria-label={text(locale, "Customer help topics", "موضوعات المساعدة")}
        >
          <Link href={`/${locale}/delivery`}>
            {text(locale, "Delivery", "التوصيل")}
          </Link>
          <Link href={`/${locale}/returns`}>
            {text(locale, "Returns & exchanges", "الإرجاع والاستبدال")}
          </Link>
          <Link href={`/${locale}/orders/track`}>
            {text(locale, "Track an order", "تتبّع الطلب")}
          </Link>
          <Link href={`/${locale}/answers`}>
            {text(locale, "Buying questions", "أسئلة الشراء")}
          </Link>
        </nav>
      )}
      {info === "corporate-gifting" && <GiftAllowance locale={locale} />}
      {info === "corporate-gifting" && <Ideas locale={locale} business />}
      {published && (
        <section
          aria-label={localize(published.title, locale)}
          style={{ overflowWrap: "anywhere" }}
        >
          {localize(published.body, locale)
            .split(/\n\s*\n/)
            .map((paragraph, index) => (
              <p key={index} style={{ whiteSpace: "pre-line" }}>
                {paragraph}
              </p>
            ))}
        </section>
      )}
      {info === "corporate-gifting" && (
        <GiftEnquiry
          locale={locale}
          service="corporate-gifting"
          initialMessage={[
            briefText(locale, "business", search),
            finderEnquiryMessage(locale, parseGiftPreferences(search)),
          ]
            .filter(Boolean)
            .join("\n")}
          received={search.enquiry === "received"}
        />
      )}
      {info === "contact" &&
        (search.topic === "gift-advice" ? (
          evidence ? (
            <section>
              <p>
                <Link
                  className="text-link"
                  href={`/${locale}${evidence.sourcePath}`}
                >
                  {text(locale, "Read the buying guide", "اقرأ دليل الشراء")}
                </Link>
              </p>
              <GiftEnquiry
                locale={locale}
                question={{
                  slug: evidence.slug,
                  title: evidence.question[locale],
                }}
                initialMessage={[productQuestion, evidence.prompt[locale]]
                  .filter(Boolean)
                  .join("\n")}
                received={search.enquiry === "received"}
              />
            </section>
          ) : (
            <GiftEnquiry
              locale={locale}
              {...(pack
                ? { pack }
                : personal.guide && !piece
                  ? { guide: personal.guide }
                  : { service: "gift-advice" as const })}
              initialMessage={[
                productQuestion,
                destinationQuestion(search.destination, locale),
                personal.message,
              ]
                .filter(Boolean)
                .join("\n")}
              received={search.enquiry === "received"}
            />
          )
        ) : (
          <>
            <Link
              className="text-link"
              href={`/${locale}/contact?topic=gift-advice#gift-enquiry`}
            >
              {text(
                locale,
                "Something else? Ask for gift advice",
                "تبحث عن هدية أخرى؟ اطلب مساعدة في الاختيار",
              )}
            </Link>
            <GiftEnquiry locale={locale} />
          </>
        ))}
      {info === "privacy" && (
        <section id="gift-enquiry-privacy">
          <h2>{text(locale, "WhatsApp", "واتساب")}</h2>
          <p>
            {text(
              locale,
              "Product links open WhatsApp with a draft containing the selected option, displayed price and page link. Opening a WhatsApp draft shares the selected items or brief, including any message, with WhatsApp. The reply email field is excluded. Review your draft before sending. WhatsApp handles the chat under its own privacy policy. Never send card details.",
              "تفتح روابط المنتجات واتساب بمسودة تتضمن الخيار المحدد والسعر المعروض ورابط الصفحة. عند فتح المسودة تُشارك القطع المختارة أو تفاصيل الطلب والرسالة مع واتساب دون حقل البريد الإلكتروني. راجع المسودة قبل الإرسال. تخضع المحادثة لسياسة خصوصية واتساب. لا ترسل بيانات البطاقة.",
            )}
          </p>
          <h2>{text(locale, "Gift enquiries", "استفسارات الهدايا")}</h2>
          <p>
            {text(
              locale,
              "When you submit an order request or gift enquiry, Arabian Souq stores your reply email, the product and option, guide, buying question, design or gift service you selected, your language, your message and the submission date. A product or corporate enquiry also includes any quantity, budget, city or requested date you supply. The store owner can read your enquiry in the private dashboard and use your email to respond. Please leave out payment details and information about other people.",
              "عند إرسال طلب شراء أو استفسار عن هدية، يحفظ السوق العربي بريدك للردّ والمنتج والخيار أو الدليل أو سؤال الشراء أو التصميم أو خدمة الهدايا التي اخترتها ولغتك ورسالتك وتاريخ الإرسال. ويشمل استفسار المنتجات أو الشركات كذلك ما تذكره من عدد الهدايا والميزانية والمدينة والموعد المطلوب. يستطيع مالك المتجر الاطلاع على الاستفسار في لوحة الإدارة الخاصة واستخدام بريدك للردّ. يُرجى عدم إدراج بيانات الدفع أو معلومات شخصية تخصّ الآخرين.",
            )}
          </p>
        </section>
      )}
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
      {!published &&
        page.sections.map((section, index) => (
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
