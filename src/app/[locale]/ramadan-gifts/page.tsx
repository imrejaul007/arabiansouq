import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localize } from "@/lib/catalog";
import {
  getPublishedGuides,
  getPublishedLanding,
  getPublishedLandingPages,
} from "@/lib/editorial-store";
import {
  giftRecipients,
  giftRecipientLabels,
  giftProductTypes,
  giftProductTypeLabels,
  parseGiftPreferences,
  type GiftRecipient,
} from "@/lib/gifting";
import { getGiftGuide, giftGuidePath } from "@/lib/gift-guides";
import { findRamadanGifts } from "@/lib/gifting-store";
import { getRamadanConceptPreviews } from "@/lib/store-catalog";
import { RamadanConceptGallery } from "@/components/ramadan-concept-gallery";
import { launchReady, pageMetadata, text } from "@/lib/site";
import { ProductCard } from "@/components/product-card";
import { GiftEnquiry } from "@/components/gift-enquiry";
import { finderEnquiryMessage } from "@/lib/gift-services";
import { GuideContent } from "@/components/guide-content";
import { EditorialRelated } from "@/components/editorial-related";

const recipientGuideSlugs: Partial<Record<GiftRecipient, string>> = {
  "for-her": "for-her",
  "for-him": "for-him",
  parents: "for-parents",
  hosts: "for-hosts",
};

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export async function generateMetadata({ params, searchParams }: Props) {
  const [{ locale }, search] = await Promise.all([params, searchParams]);
  if (!isLocale(locale)) return {};
  const [published, hub] = await Promise.all([
    getPublishedGuides(),
    getPublishedLanding("/ramadan-gifts"),
  ]);
  const index =
    launchReady() &&
    published.length > 0 &&
    ["recipient", "type", "budget", "size", "after", "enquiry"].every(
      (key) => !search[key],
    );
  return {
    ...pageMetadata(
      locale,
      hub
        ? localize(hub.seoTitle ?? hub.title, locale)
        : text(
            locale,
            "Ramadan gift ideas in Abu Dhabi",
            "أفكار هدايا رمضان في أبوظبي",
          ),
      hub
        ? localize(hub.seoDescription ?? hub.excerpt, locale)
        : text(
            locale,
            "Choose a thoughtful Ramadan gift: compare abayas, jalabiyas, jewellery, attar, oud and tasbih, with practical guidance for the people you care about.",
            "اختر هدية رمضان بعناية: قارن العبايات والجلابيات والمجوهرات والعطور والعود والسبح، مع نصائح عملية لمن تهتم بهم.",
          ),
      "/ramadan-gifts",
      { image: hub?.image ?? "/images/gifting.webp" },
    ),
    robots: { index, follow: launchReady() },
  };
}
export default async function RamadanGifts({ params, searchParams }: Props) {
  const [{ locale }, search] = await Promise.all([params, searchParams]);
  if (!isLocale(locale)) notFound();
  const preferences = parseGiftPreferences(search);
  const after = typeof search.after === "string" ? search.after : undefined;
  const [guides, hub] = await Promise.all([
    getPublishedGuides(),
    getPublishedLanding("/ramadan-gifts"),
  ]);
  const [result, landingPages, concepts] = await Promise.all([
    findRamadanGifts(locale, preferences, 12, after, hub?.productQuery)
      .then((data) => ({ ...data, unavailable: false }))
      .catch(() => {
        console.error(
          "Ramadan product recommendations are temporarily unavailable.",
        );
        return {
          products: [],
          pageInfo: { hasNextPage: false, endCursor: null },
          unavailable: true,
        };
      }),
    getPublishedLandingPages().catch(() => []),
    getRamadanConceptPreviews(locale).catch(() => {
      console.error("Ramadan concept previews are temporarily unavailable.");
      return [];
    }),
  ]);
  const t = (en: string, ar: string) => text(locale, en, ar);
  const recipientGuide =
    preferences.recipient && recipientGuideSlugs[preferences.recipient];
  const guide = getGiftGuide(
    recipientGuide ??
      (preferences.sizeKnown === false ? "without-knowing-their-size" : ""),
  );
  const helpLink = {
    path: guide ? giftGuidePath(guide.slug) : "/gifts",
    label: guide
      ? guide.title[locale]
      : t("Browse gift ideas by recipient", "تصفّح أفكار الهدايا حسب الشخص"),
  };
  if (preferences.recipient === "corporate") {
    const briefQuery = new URLSearchParams({ recipient: "corporate" });
    if (preferences.productType)
      briefQuery.set("type", preferences.productType);
    if (preferences.budget !== undefined)
      briefQuery.set("budget", String(preferences.budget));
    if (preferences.sizeKnown === false) briefQuery.set("size", "unknown");
    helpLink.path = `/corporate-gifting?${briefQuery}#gift-enquiry`;
    helpLink.label = t(
      "Plan gifts for clients and teams",
      "خطّط لهدايا العملاء وفريق العمل",
    );
  }
  const choiceCards = [
    {
      title: t("An abaya chosen for her", "عباية تختارها لها"),
      detail: t(
        "Begin with her preferred cut, garment measurements and everyday colours.",
        "ابدأ بالقصّة المفضّلة وقياسات القطعة والألوان التي ترتديها.",
      ),
      slug: "choosing-abaya-gift-size",
      image: "/images/fashion.webp",
    },
    {
      title: t("A jalabiya for family gatherings", "جلابية للّقاءات العائلية"),
      detail: t(
        "Compare fabric, lining, length and ease before choosing a dress.",
        "قارن القماش والبطانة والطول واتساع القصّة قبل اختيار الجلابية.",
      ),
      slug: "jalabiya-fabrics-and-fit",
      image: "/images/fashion.webp",
    },
    {
      title: t("Jewellery with a personal touch", "مجوهرات بلمسة شخصية"),
      detail: t(
        "Let her existing favourites guide the style, finish and fit.",
        "استلهم الأسلوب واللون والمقاس من قطعها المفضّلة.",
      ),
      slug: "choosing-jewellery-gift",
      image: "/images/jewellery.webp",
    },
    {
      title: t("Attar or dehn al oud", "عطر زيتي أم دهن عود"),
      detail: t(
        "Understand the format and scent preferences before building a fragrance gift.",
        "تعرّف إلى نوع العطر والروائح المفضّلة قبل تكوين الهدية.",
      ),
      slug: "attar-and-dehn-al-oud",
      image: "/images/fragrance.webp",
    },
    {
      title: t("Oud & bakhoor for the home", "عود وبخور للمنزل"),
      detail: t(
        "Choose with the recipient’s space, preferences and equipment in mind.",
        "اختر وفق مساحة المنزل وذوق المستلم والمبخرة التي يستخدمها.",
      ),
      slug: "oud-chips-and-bakhoor",
      image: "/images/oud.webp",
    },
    {
      title: t("A tasbih, thoughtfully selected", "مسبحة مختارة بعناية"),
      detail: t(
        "Compare the bead count, size, finish and handling rather than guessing a material.",
        "قارن عدد الحبات وحجمها وتشطيبها وملمسها، وتحقّق من الخامة.",
      ),
      slug: "choosing-tasbih-gift",
      image: "/images/gifting.webp",
    },
  ];
  const availableGuides = new Set(guides.map((guide) => guide.slug));
  const nextParams = new URLSearchParams();
  for (const [key, value] of Object.entries(search))
    if (
      ["recipient", "type", "budget", "size"].includes(key) &&
      typeof value === "string"
    )
      nextParams.set(key, value);
  if (result.pageInfo.endCursor)
    nextParams.set("after", result.pageInfo.endCursor);
  return (
    <>
      <section className="ramadan-hero container">
        <div>
          <p className="eyebrow">
            {t("RAMADAN · ABU DHABI", "رمضان · أبوظبي")}
          </p>
          <h1>
            {hub
              ? localize(hub.title, locale)
              : t(
                  "Ramadan gifts, chosen with care.",
                  "هدايا رمضانية تُختار بعناية.",
                )}
          </h1>
          <p>
            {hub
              ? localize(hub.excerpt, locale)
              : t(
                  "An abaya in a familiar silhouette. A fragrance they look forward to wearing. A small piece of jewellery chosen with care. Explore Ramadan gift ideas through the details that make a present feel personal.",
                  "عباية بقصّة يحبّونها، أو عطر يسعدون باستخدامه، أو قطعة مجوهرات اختيرت بعناية. اكتشف أفكار هدايا رمضان من خلال التفاصيل التي تمنح الهدية معناها الشخصي.",
                )}
          </p>
          <div className="hero-buttons">
            <a className="button dark" href="#gift-ideas">
              {t("Explore gift ideas", "اكتشف أفكار الهدايا")}
            </a>
            <a className="text-link" href="#gift-finder">
              {t("Find a gift", "ابحث عن هدية")}
            </a>
            <Link
              className="text-link"
              href={`/${locale}/ramadan-gifts/guidebook`}
            >
              {t(
                "Read the Ramadan gift guidebook",
                "اقرأ دليل اختيار هدايا رمضان",
              )}
            </Link>
            {!!concepts.length && (
              <a className="text-link" href="#gift-concepts">
                {t("View gift-box designs", "شاهد تصاميم صناديق الهدايا")}
              </a>
            )}
          </div>
        </div>
        <div className="ramadan-hero-image">
          <Image
            src={hub?.image ?? "/images/gifting.webp"}
            alt={t(
              "An Arabian gift presentation concept",
              "تصوّر لتقديم هدية عربية",
            )}
            fill
            priority
            sizes="(max-width: 720px) 100vw, 45vw"
          />
        </div>
      </section>
      <section className="container section" id="gift-ideas">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {t("CHOOSE WITH CONFIDENCE", "اختر بثقة")}
            </p>
            <h2>
              {t(
                "Ramadan gift ideas for Abu Dhabi",
                "أفكار هدايا رمضان في أبوظبي",
              )}
            </h2>
          </div>
        </div>
        <p className="section-intro">
          {t(
            "Start with what you know about the person and the occasion. Then check the exact contents, size, care instructions and presentation. These guides help you choose a Ramadan gift that reflects their preferences before you order.",
            "ابدأ بما تعرفه عن الشخص والمناسبة، ثم راجع المحتويات الدقيقة والمقاس وتعليمات العناية والتغليف. تساعدك هذه الأدلة على اختيار هدية رمضانية تناسب ذوق من تهدي قبل إتمام الطلب.",
          )}
        </p>
        <div className="ramadan-ideas">
          {choiceCards.map((card) => (
            <article className="info-card" key={card.slug}>
              <h3>{card.title}</h3>
              <p>{card.detail}</p>
              {availableGuides.has(card.slug) && (
                <Link
                  className="text-link"
                  href={`/${locale}/journal/${card.slug}`}
                >
                  {t("Read the guide", "اقرأ الدليل")}
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>
      {hub && (
        <section className="container prose-page">
          <GuideContent sections={hub.sections} locale={locale} />
          <EditorialRelated entry={hub} locale={locale} />
        </section>
      )}
      <RamadanConceptGallery concepts={concepts} locale={locale} />
      <section className="container section" id="gift-finder">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {t("START WITH THE PERSON", "ابدأ بمن تهدي")}
            </p>
            <h2>{t("Find your Ramadan gift", "اعثر على هدية رمضان")}</h2>
          </div>
        </div>
        <p className="section-intro">
          {t(
            "Choose the person, the kind of gift and your product budget. Recommendations use the collection’s stated gift details and available stock. Delivery charges are confirmed separately at checkout.",
            "اختر الشخص ونوع الهدية وميزانية المنتجات. تعتمد الاقتراحات على تفاصيل الإهداء المعلنة والمخزون المتاح. تُحدَّد رسوم التوصيل بشكل منفصل عند إتمام الطلب.",
          )}
        </p>
        <form
          method="get"
          action={`/${locale}/ramadan-gifts#gift-finder`}
          className="gift-finder-form"
        >
          <label>
            {t("Who is it for?", "لمن الهدية؟")}
            <select name="recipient" defaultValue={preferences.recipient ?? ""}>
              <option value="">{t("Anyone special", "شخص عزيز")}</option>
              {giftRecipients.map((recipient) => (
                <option key={recipient} value={recipient}>
                  {giftRecipientLabels[recipient][locale]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Gift type", "نوع الهدية")}
            <select name="type" defaultValue={preferences.productType ?? ""}>
              <option value="">
                {t("All gift types", "كل أنواع الهدايا")}
              </option>
              {giftProductTypes.map((type) => (
                <option key={type} value={type}>
                  {giftProductTypeLabels[type][locale]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Product budget (AED)", "ميزانية المنتجات (درهم)")}
            <input
              type="number"
              name="budget"
              min="1"
              max="999999"
              step="0.01"
              defaultValue={preferences.budget ?? ""}
              placeholder={t("Any budget", "أي ميزانية")}
            />
          </label>
          <label>
            {t("Clothing or jewellery size", "مقاس الملابس أو المجوهرات")}
            <select
              name="size"
              defaultValue={
                preferences.sizeKnown === false ? "unknown" : "known"
              }
            >
              <option value="known">
                {t("I can confirm the size", "أستطيع تأكيد المقاس")}
              </option>
              <option value="unknown">
                {t("Show gifts without sizing", "هدايا لا تتطلب مقاساً")}
              </option>
            </select>
          </label>
          <button className="button dark" type="submit">
            {t("Show gift ideas", "عرض اقتراحات الهدايا")}
          </button>
        </form>
        {result.products.length ? (
          <>
            <div className="product-grid">
              {result.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  locale={locale}
                />
              ))}
            </div>
            {result.pageInfo.hasNextPage && (
              <Link
                className="button"
                href={`/${locale}/ramadan-gifts?${nextParams.toString()}#gift-finder`}
              >
                {t("More matching gifts", "المزيد من الهدايا المناسبة")}
              </Link>
            )}
          </>
        ) : (
          <div className="gift-empty prose-card">
            <h3>
              {t(
                "Let the details guide your choice.",
                "دع التفاصيل ترشد اختيارك.",
              )}
            </h3>
            <p>
              {t(
                result.unavailable
                  ? "Gift recommendations are temporarily unavailable. You can still explore our gift guides below."
                  : "No available products match these choices. Read the guides below or try fewer filters to explore other available options.",
                result.unavailable
                  ? "اقتراحات المنتجات غير متاحة مؤقتاً. يمكنك استكشاف أدلة الهدايا أدناه."
                  : "لا توجد حالياً منتجات متاحة تطابق هذه الاختيارات. اقرأ الأدلة أدناه أو قلّل عوامل التصفية للاطلاع على أي خيارات أخرى متاحة.",
              )}
            </p>
            <div className="gift-recipient-links">
              <Link className="text-link" href={`/${locale}${helpLink.path}`}>
                {helpLink.label}
              </Link>
              {(Object.keys(preferences).length > 0 || after) && (
                <Link
                  className="text-link"
                  href={`/${locale}/ramadan-gifts#gift-finder`}
                >
                  {t("Clear gift preferences", "مسح تفضيلات الهدية")}
                </Link>
              )}
            </div>
          </div>
        )}
        <GiftEnquiry
          locale={locale}
          service="ramadan-gifts"
          initialMessage={finderEnquiryMessage(locale, preferences)}
          received={search.enquiry === "received"}
        />
        {!!landingPages.length && (
          <nav
            className="gift-recipient-links"
            aria-label={t("Ramadan collections", "مجموعات رمضان")}
          >
            {landingPages
              .filter((page) => page.path !== "/ramadan-gifts")
              .map((page) => {
                const recipient = giftRecipients.find((value) =>
                  page.path.endsWith(`/${value}`),
                );
                return recipient ? (
                  <Link
                    key={page.path}
                    className="text-link"
                    href={`/${locale}${page.path}`}
                  >
                    {giftRecipientLabels[recipient][locale]}
                  </Link>
                ) : null;
              })}
          </nav>
        )}
      </section>
      <section className="container section ramadan-planning">
        <div>
          <p className="eyebrow">{t("BEFORE YOU CHOOSE", "قبل الاختيار")}</p>
          <h2>
            {t("Plan the gift and the handover.", "خطّط للهدية ولموعد تقديمها.")}
          </h2>
          <p>
            {t(
              "For an iftar visit, think about whether the host can enjoy the gift later without preparing or serving it immediately. For clothing, confirm measurements quietly. For fragrance, choose a preference you know. If you are bringing several items together, check the list of included pieces and whether the box and note are part of the offer.",
              "عند زيارة إفطار، فكّر في هدية يستمتع بها المضيف لاحقاً دون حاجة إلى تجهيزها أو تقديمها فوراً. تأكّد من قياسات الملابس بطريقة لطيفة، واختر في العطور ذوقاً تعرفه. وعند جمع عدة قطع، راجع المحتويات وما إذا كان الصندوق وبطاقة الإهداء مشمولين.",
            )}
          </p>
          <p>
            {t(
              "An arrival date depends on the actual destination and order. Check the published delivery details and leave time to confirm names, sizes and your message. A campaign photograph is inspiration; the product page should tell you exactly what will be delivered.",
              "يعتمد موعد الوصول على الوجهة والطلب الفعليين. راجع تفاصيل التوصيل المنشورة واترك وقتاً لتأكيد الأسماء والمقاسات ورسالتك. صورة الحملة للإلهام؛ أما صفحة المنتج فيجب أن توضّح ما سيصلك بالتحديد.",
            )}
          </p>
          <Link className="text-link" href={`/${locale}/delivery`}>
            {t("Delivery information", "معلومات التوصيل")}
          </Link>
        </div>
        <aside className="prose-card">
          <h3>{t("Bring a little of yourself", "أضف شيئاً منك")}</h3>
          <p>
            {t(
              "A short Arabic or English note can make a carefully chosen gift feel warmer. Choose words you would naturally say to the recipient.",
              "قد تمنح رسالة قصيرة بالعربية أو الإنجليزية الهدية مزيداً من الدفء. اختر كلمات تخاطب بها المستلم بطريقتك المعتادة.",
            )}
          </p>
          {availableGuides.has("arabic-ramadan-gift-messages") && (
            <Link
              className="text-link"
              href={`/${locale}/journal/arabic-ramadan-gift-messages`}
            >
              {t("Find words for your gift card", "اختر كلمات بطاقة الإهداء")}
            </Link>
          )}
          <p>
            <Link className="text-link" href={`/${locale}/gifts`}>
              {t("Find a gift by recipient", "اختر هدية حسب الشخص")}
            </Link>
          </p>
          <h3>{t("Planning gifts for a team?", "تخطّط لهدايا فريق؟")}</h3>
          <p>
            {t(
              "Prepare quantities, the delivery location and approval dates before requesting a proposal.",
              "جهّز الكميات ووجهة التوصيل ومواعيد الاعتماد قبل طلب عرض.",
            )}
          </p>
          {availableGuides.has("corporate-ramadan-gift-planning") && (
            <Link
              className="text-link"
              href={`/${locale}/journal/corporate-ramadan-gift-planning`}
            >
              {t(
                "Read the corporate planning guide",
                "اقرأ دليل هدايا الشركات",
              )}
            </Link>
          )}
        </aside>
      </section>
      {!!guides.length && (
        <section className="container section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {t("THE RAMADAN JOURNAL", "مجلّة رمضان")}
              </p>
              <h2>
                {t(
                  "Useful answers before you order.",
                  "إجابات مفيدة قبل الطلب.",
                )}
              </h2>
            </div>
            <Link className="text-link" href={`/${locale}/journal`}>
              {t("All guides", "كل الأدلة")}
            </Link>
          </div>
          <div className="journal-grid">
            {guides.map((guide) => (
              <article className="journal-card" key={guide.slug}>
                <h3>
                  <Link href={`/${locale}/journal/${guide.slug}`}>
                    {localize(guide.title, locale)}
                  </Link>
                </h3>
                <p>{localize(guide.excerpt, locale)}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
