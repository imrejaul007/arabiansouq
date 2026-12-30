import {
  CatalogueInterruption,
  catalogueUnavailable,
} from "@/components/catalogue-interruption";
import { CatalogueReferences } from "@/components/catalogue-references";
import { ShoppingLinks } from "@/components/shopping";
import Link from "next/link";
import Image from "next/image";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { Sparkles, Gift, Flower2, Gem, HeartHandshake } from "lucide-react";
import { categories, isLocale, localize } from "@/lib/catalog";
import { getStoreBrands } from "@/lib/brands";
import { getCatalogPage } from "@/lib/store-catalog";
import { ProductCard } from "@/components/product-card";
import { text, pageMetadata } from "@/lib/site";
import { checkoutConfiguration } from "@/lib/commerce/settings";
import { hasPublishedSalesPolicies } from "@/lib/content-store";
import { isDatabaseConfigured } from "@/lib/db";
import { retailShelfProducts } from "@/lib/retail-merchandising";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(
    locale,
    text(
      locale,
      "Arabian fragrance, oud, fashion and gifts",
      "العطور العربية والعود والأزياء والهدايا",
    ),
    text(
      locale,
      "Discover fragrances, fashion, jewellery and thoughtful gifts from Al Mutalib, 10 Stone and Al Rida.",
      "اكتشف العطور والأزياء والمجوهرات والهدايا المختارة من المطالب و10 ستون والرضا.",
    ),
    "",
    { absoluteTitle: true },
  );
}
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const contents = await Promise.all([
    (async () => {
      // Shopping readiness is independent of the search indexing flag.
      const canShop =
        isDatabaseConfigured() &&
        (await checkoutConfiguration()).checkoutEnabled &&
        (await hasPublishedSalesPolicies({ strict: true }));
      const available = canShop
        ? (await getCatalogPage({ locale, first: 8, availableOnly: true }))
            .products
        : [];
      const references = available.length
        ? []
        : (await getCatalogPage({ locale, first: 4, includeSamples: false }))
            .products;
      return { available, references };
    })(),
    getStoreBrands(),
    Promise.all(
      categories.map(async (category) => {
        const { products } = await getCatalogPage({
          locale,
          first: 12,
          query: "category:" + category.id,
          includeSamples: false,
          includeEnquiries: true,
        });
        return { category, products };
      }),
    ),
  ]).catch(catalogueUnavailable);
  if (!contents) return <CatalogueInterruption locale={locale} />;
  const [selection, brands, departments] = contents;
  const products = selection.available;
  const featuredIds = new Set(
    [...products, ...selection.references].map((product) => product.id),
  );
  const shelves = departments
    .map(({ category, products }) => ({
      category,
      products: retailShelfProducts(products, category.id, featuredIds),
    }))
    .filter((shelf) => shelf.products.length > 0);
  const houses = brands.filter((brand) => brand.id !== "arabian-souq");
  return (
    <>
      <form
        role="search"
        className="home-search container"
        action={`/${locale}/shop`}
      >
        <input
          type="search"
          name="q"
          required
          maxLength={200}
          aria-label={text(
            locale,
            "Search products and gifts",
            "ابحث عن المنتجات والهدايا",
          )}
          placeholder={text(
            locale,
            "Try oud, gifts for mum or gifts under AED 300",
            "جرّب عود، هدية لأمي، أو هدايا بأقل من ٣٠٠ درهم",
          )}
        />
        <button type="submit">{text(locale, "Search", "بحث")}</button>
      </form>
      <section className="hero retail-hero container">
        <div className="hero-copy">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="tiny-star">✧</span>
              {text(
                locale,
                "A WORLD OF ARABIAN ELEGANCE",
                "عالمٌ من الأناقة العربية",
              )}
            </p>
            <h1>
              {text(locale, "Shop Arabian luxury", "تسوّق الفخامة العربية")}
            </h1>
            <p className="hero-description">
              {text(
                locale,
                "Explore perfumes, natural oud, abayas, jewellery and gifts from Al Mutalib, Al Rida and 10 Stone.",
                "تسوّق العطور والعود الطبيعي والعبايات والمجوهرات والهدايا من المطالب والرضا و10 ستون.",
              )}
            </p>
            <div className="hero-buttons">
              <Link href={`/${locale}/shop`} className="button dark">
                {text(locale, "Shop all products", "تسوّق جميع المنتجات")}
              </Link>
              <Link href={`/${locale}/ramadan-gifts`} className="text-link">
                {text(locale, "Ramadan gift ideas", "أفكار هدايا رمضان")}
              </Link>
            </div>
            <div className="hero-footnote">
              <span className="line" />
              {text(
                locale,
                "From our houses, to your home.",
                "من علاماتنا، إلى بيتك.",
              )}
            </div>
          </div>
        </div>
        <div className="hero-image">
          <Image
            src="/images/hero.webp"
            alt={text(
              locale,
              "Gift idea with perfume, drop earrings and a brass bowl of oud",
              "فكرة هدية تجمع عطراً وأقراطاً وقطع عود في وعاء نحاسي",
            )}
            fill
            preload
            sizes="(max-width: 720px) 100vw, 60vw"
          />
          <div className="hero-image-caption">
            <span>
              {text(
                locale,
                "THE EVERYDAY, MADE BEAUTIFUL",
                "جمالٌ في تفاصيل كلّ يوم",
              )}
            </span>
            <span>Arabian SouQ</span>
          </div>
        </div>
      </section>
      <section className="section container retail-categories">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {text(locale, "SHOP DEPARTMENTS", "أقسام التسوّق")}
            </p>
            <h2>{text(locale, "Shop by category", "تسوّق حسب الفئة")}</h2>
          </div>
          <Link className="text-link" href={`/${locale}/shop`}>
            {text(locale, "Shop all", "تسوّق الكل")}
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <Link
              key={c.id}
              className="category-card"
              href={`/${locale}/collections/${c.id}`}
            >
              <Image
                src={`/images/departments/${c.id}.webp`}
                alt=""
                fill
                sizes="(max-width: 600px) 46vw, 20vw"
              />
              <div>
                <h3>{localize(c.name, locale)}</h3>
                <span>
                  {text(locale, "Explore the collection", "اكتشف المجموعة")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      {selection.references.length > 0 && (
        <div className="container">
          <CatalogueReferences
            products={selection.references}
            locale={locale}
          />
        </div>
      )}
      {products.length > 0 ? (
        <section className="section section-soft">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  {text(locale, "THE CONSIDERED EDIT", "مختارات بعناية")}
                </p>
                <h2>{text(locale, "Featured products", "منتجات مختارة")}</h2>
              </div>
              <Link className="text-link" href={`/${locale}/shop`}>
                {text(locale, "Shop the edit", "تصفّح المختارات")}
              </Link>
            </div>
            <div className="product-grid">
              {products.slice(0, 8).map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {shelves.map(({ category, products }) => (
        <section className="container retail-shelf" key={category.id}>
          <div className="section-heading">
            <h2>{localize(category.name, locale)}</h2>
            <Link
              className="text-link"
              href={`/${locale}/collections/${category.id}`}
            >
              {text(locale, "View all", "عرض الكل")}
            </Link>
          </div>
          {products.some((product) => product.enquiryListing) && (
            <p className="retail-shelf-note">
              {text(
                locale,
                "Enquiry listings require confirmation of price, stock and the exact item.",
                "تتطلب منتجات الاستفسار تأكيد السعر والمخزون والمنتج المحدد.",
              )}
            </p>
          )}
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        </section>
      ))}
      <nav
        className="container retail-shopping-links"
        aria-label={text(locale, "More ways to shop", "طرق أخرى للتسوّق")}
      >
        <Link href={`/${locale}/collections/fragrance`}>
          {text(locale, "Shop fragrances", "تسوّق العطور")}
        </Link>
        <Link href={`/${locale}/collections/oud`}>
          {text(locale, "Shop oud & bakhoor", "تسوّق العود والبخور")}
        </Link>
        <Link href={`/${locale}/collections/gifts`}>
          {text(locale, "Shop gift sets", "تسوّق مجموعات الهدايا")}
        </Link>
        <Link href={`/${locale}/gift-builder`}>
          {text(locale, "Build a gift", "كوّن هديتك")}
        </Link>
      </nav>
      <div className="house-ribbon">
        <span>
          {text(
            locale,
            "A family of distinctive houses",
            "عائلة من العلامات المميّزة",
          )}
        </span>
        {houses.map((brand, index) => (
          <Fragment key={brand.id}>
            {index > 0 && <span className="ribbon-dot">✧</span>}
            <Link
              className={
                brand.id === "10-stone"
                  ? "stone-wordmark"
                  : brand.id === "al-rida"
                    ? "rida-wordmark"
                    : undefined
              }
              href={`/${locale}/brands/${encodeURIComponent(brand.id)}`}
            >
              {brand.wordmark}
            </Link>
          </Fragment>
        ))}
      </div>
      <ShoppingLinks locale={locale} ready={products.length > 0} />
      <section className="gift-feature">
        <div className="gift-feature-image">
          <Image
            src="/images/gifting.webp"
            alt={text(
              locale,
              "Thoughtful gift wrapping with forest green ribbon",
              "تغليف هدية أنيق بشريط أخضر",
            )}
            fill
            sizes="(max-width: 720px) 100vw, 50vw"
          />
        </div>
        <div className="gift-feature-copy">
          <p className="eyebrow">
            {text(locale, "THE JOY OF GIVING", "بهجة العطاء")}
          </p>
          <span className="ornament">✧</span>
          <h2>
            {text(locale, "Some gifts", "بعض الهدايا")}
            <br />
            <em>{text(locale, "say everything.", "تقول كلّ شيء.")}</em>
          </h2>
          <p>
            {text(locale, "Choose a gift for ", "اختر هدية ")}
            <Link href={`/${locale}/gifts/for-sister`}>
              {text(locale, "your sister", "لأختك")}
            </Link>
            {text(locale, ", compare ideas for ", "، أو قارن بين أفكار ")}
            <Link href={`/${locale}/gifts/for-siblings`}>
              {text(locale, "several siblings", "لهدايا الإخوة والأخوات")}
            </Link>
            {text(
              locale,
              ", or find one present for ",
              "، أو ابحث عن هدية واحدة ",
            )}
            <Link href={`/${locale}/gifts/for-family`}>
              {text(locale, "the whole family", "للعائلة كلها")}
            </Link>
            {"."}
          </p>
          <div className="hero-buttons">
            <Link className="button light" href={`/${locale}/gifts`}>
              {text(locale, "Find gifts by recipient", "اختر هدية حسب الشخص")}
            </Link>
            <Link
              className="text-link light-text"
              href={`/${locale}/gift-builder`}
            >
              {text(locale, "Create your own set", "كوّن هديتك")}
            </Link>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {text(
                locale,
                "OUR HOUSES. SHARED VALUES.",
                "علاماتنا. قيمٌ تجمعنا.",
              )}
            </p>
            <h2>
              {text(
                locale,
                "Meet the names behind the pieces.",
                "تعرّف إلى حكاية كلّ قطعة.",
              )}
            </h2>
          </div>
          <Link className="text-link" href={`/${locale}/brands`}>
            {text(locale, "Our houses", "علاماتنا")}
          </Link>
        </div>
        <div className="brand-grid">
          {houses.map((b) => (
            <Link
              href={`/${locale}/brands/${encodeURIComponent(b.id)}`}
              className="brand-card"
              key={b.id}
            >
              <div className="brand-card-image">
                <Image
                  src={b.image}
                  alt={localize(b.name, locale)}
                  fill
                  sizes="(max-width:720px) 90vw,33vw"
                />
              </div>
              <div className="brand-card-body">
                <span className={`brand-wordmark ${b.id}`}>{b.wordmark}</span>
                <p>{localize(b.tagline, locale)}</p>
                <span className="text-link">
                  {text(locale, "Discover the house", "اكتشف العلامة")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="values-section container">
        <div>
          <Flower2 strokeWidth={1.2} />
          <h3>{text(locale, "Rooted in heritage", "جذورٌ من التراث")}</h3>
          <p>
            {text(
              locale,
              "An appreciation for the rituals and details that make life beautiful.",
              "نحتفي بالطقوس والتفاصيل التي تمنح الحياة جمالها.",
            )}
          </p>
        </div>
        <div>
          <Gem strokeWidth={1.2} />
          <h3>{text(locale, "Chosen with intention", "اختيارات لها معنى")}</h3>
          <p>
            {text(
              locale,
              "Distinctive pieces, brought together in one considered destination.",
              "قطع مميّزة نجمعها لك في وجهة واحدة بعناية.",
            )}
          </p>
        </div>
        <div>
          <Gift strokeWidth={1.2} />
          <h3>{text(locale, "Made for giving", "للعطاء والمحبّة")}</h3>
          <p>
            {text(
              locale,
              "Small gestures and meaningful celebrations, beautifully considered.",
              "للفتات الصغيرة والمناسبات الغالية، تفاصيل مدروسة بحبّ.",
            )}
          </p>
        </div>
      </section>
      <section className="journal-teaser container">
        <div>
          <p className="eyebrow">
            {text(locale, "NOTES FROM OUR WORLD", "من عالمنا")}
          </p>
          <h2>
            {text(
              locale,
              "Stories worth slowing down for.",
              "حكايات تستحقّ التأمّل.",
            )}
          </h2>
          <p>
            {text(
              locale,
              "Explore fragrance rituals, personal style and the art of a thoughtful gift.",
              "اكتشف طقوس العطر والأناقة الشخصية وفنّ اختيار الهدايا.",
            )}
          </p>
          <Link className="text-link" href={`/${locale}/journal`}>
            {text(locale, "Read the journal", "اقرأ المجلّة")}
          </Link>
          {" · "}
          <Link className="text-link" href={`/${locale}/research`}>
            {text(locale, "Reviewed buying guides", "أدلة شراء تمت مراجعتها")}
          </Link>
        </div>
        <div className="journal-teaser-image">
          <Image
            src="/images/architecture.webp"
            alt={text(
              locale,
              "Incense in a sunlit courtyard",
              "بخور في فناء مضاء بالشمس",
            )}
            fill
            sizes="(max-width:720px) 90vw,45vw"
          />
        </div>
      </section>
    </>
  );
}
