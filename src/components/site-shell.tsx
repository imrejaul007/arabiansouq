"use client";
import { Measurement } from "./measurement";
import { ProductSearchPreview } from "./product-search-preview";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  House,
  Gift,
  Search,
  ShoppingBag,
  Heart,
  UserRound,
  Menu,
  X,
  Globe2,
  ChevronDown,
  Sparkles,
  Check,
} from "lucide-react";
import { useCart } from "./cart-provider";
import { categories, localize, type Locale } from "@/lib/catalog";
import { text } from "@/lib/site";
import { searchQueryMaxLength } from "@/lib/browse";
import {
  giftProductTypeLabels,
  giftProductTypes,
  giftTypeCategory,
} from "@/lib/gifting";
import { localeNavigationHref } from "@/lib/locale-navigation";

const nav = [
  { slug: "shop", en: "Shop all", ar: "تسوّق الكل" },
  { slug: "collections/fragrance", en: "Fragrance", ar: "العطور" },
  { slug: "collections/oud", en: "Oud & bakhoor", ar: "العود والبخور" },
  { slug: "collections/fashion", en: "Fashion", ar: "الأزياء" },
  { slug: "collections/jewellery", en: "Jewellery", ar: "المجوهرات" },
  { slug: "gifts", en: "Gifts", ar: "الهدايا" },
  { slug: "ramadan-gifts", en: "Ramadan gifts", ar: "هدايا رمضان" },
  { slug: "brands", en: "Brands", ar: "العلامات التجارية" },
];
export function Wordmark() {
  return (
    <span className="wordmark">
      Arabian <span>SouQ</span>
      <span className="wordmark-sub">السوق العربي</span>
    </span>
  );
}
export function SiteShell({
  locale,
  preview,
  whatsapp,
  children,
}: {
  locale: Locale;
  preview: boolean;
  whatsapp?: string;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const searchParams = useSearchParams();
  const { items, saved, hydrated } = useCart();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [desktopQuery, setDesktopQuery] = useState("");
  const [desktopSearch, setDesktopSearch] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    setMenu(false);
    setSearch(false);
    setDesktopSearch(false);
  }, [path]);
  useEffect(() => {
    const dialog = menuRef.current;
    if (menu) dialog?.showModal();
    else dialog?.close();
  }, [menu]);
  useEffect(() => {
    const dialog = searchRef.current;
    if (search) dialog?.showModal();
    else dialog?.close();
  }, [search]);
  useEffect(() => {
    document.body.style.overflow = menu || search ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu, search]);
  const other = locale === "ar" ? "en" : "ar";
  const languageUrl = localeNavigationHref(
    path,
    other,
    searchParams.toString(),
  );
  function switchLanguage(event: React.MouseEvent<HTMLAnchorElement>) {
    const alternate = document.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${other}"]`,
    );
    // Fragments are local to the browser. The native link already carries the query.
    event.currentTarget.href = localeNavigationHref(
      path,
      other,
      window.location.search,
      window.location.hash,
      alternate?.href,
    );
  }
  if (path === `/${locale}/admin` || path.startsWith(`/${locale}/admin/`))
    return <>{children}</>;
  return (
    <>
      <a className="skip-link" href="#main-content">
        {text(locale, "Skip to content", "انتقل إلى المحتوى")}
      </a>
      <div className="announcement">
        <span>
          {text(locale, "The art of Arabian living", "فنّ الحياة العربية")}
        </span>
        <span className="announcement-middle">
          {text(
            locale,
            "Three houses. One considered collection.",
            "ثلاث علامات. مجموعة مختارة بعناية.",
          )}
        </span>
        <Link href={`/${locale}/about`}>
          {preview
            ? text(locale, "Collection preview", "معاينة المجموعة")
            : text(locale, "Discover our story", "اكتشف حكايتنا")}{" "}
          <Sparkles size={11} />
        </Link>
      </div>
      <header className="site-header">
        <div className="header-main container">
          <button
            className="icon-button mobile-only"
            aria-label={text(locale, "Open menu", "افتح القائمة")}
            onClick={() => setMenu(true)}
          >
            <Menu size={22} />
          </button>
          <Link
            className="header-logo"
            href={`/${locale}`}
            aria-label="Arabian SouQ"
          >
            <Wordmark />
          </Link>
          <form
            role="search"
            className="header-search"
            action={`/${locale}/shop`}
            onFocus={() => setDesktopSearch(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                setDesktopSearch(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") setDesktopSearch(false);
            }}
          >
            <input
              type="search"
              maxLength={searchQueryMaxLength}
              name="q"
              value={desktopQuery}
              onChange={(event) => {
                setDesktopQuery(event.target.value);
                setDesktopSearch(true);
              }}
              aria-label={text(
                locale,
                "Search products and gift guides",
                "ابحث في المنتجات وأدلة الهدايا",
              )}
              placeholder={text(
                locale,
                "Search perfumes, oud, fashion, jewellery…",
                "ابحث عن العطور والعود والأزياء والمجوهرات…",
              )}
            />
            <button type="submit" aria-label={text(locale, "Search", "بحث")}>
              <Search size={18} />
            </button>
            {desktopSearch && (
              <ProductSearchPreview
                query={desktopQuery}
                locale={locale}
                onNavigate={() => setDesktopSearch(false)}
              />
            )}
          </form>
          <div className="header-actions">
            <a
              href={languageUrl}
              onClick={switchLanguage}
              className="language-switch"
              hrefLang={other}
            >
              {locale === "ar" ? "EN" : "العربية"}
            </a>
            <span className="header-divider" />
            <button
              className="icon-button search-trigger"
              aria-label={text(locale, "Search", "بحث")}
              onClick={() => setSearch(true)}
            >
              <Search size={21} />
            </button>
            <Link
              className="icon-button account-link"
              href={`/${locale}/account`}
              aria-label={text(locale, "Your orders", "طلباتك")}
            >
              <UserRound size={21} />
            </Link>
            <Link
              className="icon-button wishlist-link"
              href={`/${locale}/wishlist`}
              aria-label={text(locale, "Wishlist", "المفضلة")}
            >
              <Heart size={21} />
              {hydrated && saved.length > 0 && (
                <span className="count-bubble">{saved.length}</span>
              )}
            </Link>
            <Link
              className="icon-button"
              href={`/${locale}/cart`}
              aria-label={text(locale, "Shopping bag", "حقيبة التسوق")}
            >
              <ShoppingBag size={21} />
              {hydrated && items.length > 0 && (
                <span className="count-bubble">
                  {items.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </Link>
          </div>
        </div>
        <div className="header-nav">
          <nav
            className="container"
            aria-label={text(locale, "Main navigation", "القائمة الرئيسية")}
          >
            <div className="nav-links">
              {nav.map((item) => (
                <Link
                  className={
                    path === `/${locale}/${item.slug}` ? "selected" : ""
                  }
                  href={`/${locale}/${item.slug}`}
                  key={item.slug}
                >
                  {locale === "ar" ? item.ar : item.en}
                </Link>
              ))}
            </div>
            <span className="market-label">
              <Globe2 size={13} />
              {text(locale, "AED", "درهم إماراتي")}
            </span>
          </nav>
        </div>
        <details className="container retail-departments">
          <summary>
            {text(locale, "Shop by department", "تسوّق حسب القسم")}
          </summary>
          <div className="retail-department-grid">
            {categories.map((category) => (
              <div className="retail-department" key={category.id}>
                <Link
                  className="retail-department-title"
                  href={`/${locale}/collections/${category.id}`}
                  onClick={(event) => {
                    event.currentTarget
                      .closest("details")
                      ?.removeAttribute("open");
                  }}
                >
                  {localize(category.name, locale)}
                </Link>
                {giftProductTypes
                  .filter((type) => giftTypeCategory[type] === category.id)
                  .map((type) => (
                    <Link
                      key={type}
                      href={`/${locale}/collections/${category.id}?type=${type}`}
                      onClick={(event) => {
                        event.currentTarget
                          .closest("details")
                          ?.removeAttribute("open");
                      }}
                    >
                      {giftProductTypeLabels[type][locale]}
                    </Link>
                  ))}
              </div>
            ))}
            <Link
              href={`/${locale}/brands`}
              onClick={(event) => {
                event.currentTarget.closest("details")?.removeAttribute("open");
              }}
            >
              {text(locale, "Shop by brand", "تسوّق حسب العلامة")}
            </Link>
          </div>
        </details>
      </header>
      <dialog
        ref={menuRef}
        className="menu-dialog"
        aria-label={text(locale, "Main navigation", "القائمة الرئيسية")}
        onCancel={() => setMenu(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMenu(false);
        }}
      >
        <div className="drawer-inner">
          <div className="dialog-heading">
            <Wordmark />
            <button
              className="icon-button"
              onClick={() => setMenu(false)}
              aria-label={text(locale, "Close menu", "إغلاق القائمة")}
            >
              <X />
            </button>
          </div>
          <nav>
            {nav.map((item) => (
              <Link
                href={`/${locale}/${item.slug}`}
                key={item.slug}
                onClick={() => setMenu(false)}
              >
                {locale === "ar" ? item.ar : item.en}
              </Link>
            ))}
          </nav>
          <div className="drawer-bottom">
            <Link href={`/${locale}/wishlist`} onClick={() => setMenu(false)}>
              <Heart size={18} />
              {text(locale, "Your favourites", "مفضّلاتك")}
            </Link>
            <a href={languageUrl} onClick={switchLanguage} hrefLang={other}>
              <Globe2 size={18} />
              {locale === "ar" ? "English" : "العربية"}
            </a>
          </div>
        </div>
      </dialog>
      <dialog
        ref={searchRef}
        className="search-dialog"
        aria-labelledby="search-dialog-heading"
        onCancel={() => setSearch(false)}
      >
        <div className="dialog-heading">
          <h2 id="search-dialog-heading">
            {text(locale, "What are you looking for?", "عمّ تبحث؟")}
          </h2>
          <button
            className="icon-button"
            onClick={() => setSearch(false)}
            aria-label={text(locale, "Close search", "إغلاق البحث")}
          >
            <X />
          </button>
        </div>
        <form action={`/${locale}/shop`} className="large-search">
          <Search />
          <input
            autoFocus
            aria-label={text(
              locale,
              "Search products and gift guides",
              "ابحث في المنتجات وأدلة الهدايا",
            )}
            maxLength={searchQueryMaxLength}
            type="search"
            name="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={text(
              locale,
              "Oud, a special gift, a favourite piece…",
              "عود، هدية مميزة، قطعة تحبّها…",
            )}
          />
          <button className="button dark" type="submit">
            {text(locale, "Search", "بحث")}
          </button>
        </form>
        {search && (
          <ProductSearchPreview
            query={query}
            locale={locale}
            onNavigate={() => setSearch(false)}
          />
        )}
        <p className="eyebrow">
          {text(locale, "Shop by department", "تسوّق حسب القسم")}
        </p>
        <div className="search-suggestions">
          {nav
            .filter((n) => n.slug !== "shop" && n.slug !== "brands")
            .map((n) => (
              <Link
                key={n.slug}
                href={`/${locale}/${n.slug}`}
                onClick={() => setSearch(false)}
              >
                {locale === "ar" ? n.ar : n.en}
              </Link>
            ))}
        </div>
      </dialog>
      <main id="main-content">{children}</main>
      {!/^\/(en|ar)\/(admin|checkout|orders|products)(\/|$)/.test(path) && (
        <nav
          className="mobile-dock"
          aria-label={text(locale, "Shopping shortcuts", "اختصارات التسوّق")}
        >
          <Link href={`/${locale}`}>
            <House />
            {text(locale, "Home", "الرئيسية")}
          </Link>
          <button type="button" onClick={() => setSearch(true)}>
            <Search />
            {text(locale, "Search", "بحث")}
          </button>
          <Link href={`/${locale}/gifts`}>
            <Gift />
            {text(locale, "Gifts", "الهدايا")}
          </Link>
          <Link href={`/${locale}/wishlist`}>
            <Heart />
            {text(locale, "Saved", "المفضلة")}
          </Link>
          <Link href={`/${locale}/cart`}>
            <ShoppingBag />
            {text(locale, "Cart", "السلة")}
          </Link>
        </nav>
      )}
      <section className="newsletter">
        <div className="container newsletter-inner">
          <div>
            <p className="eyebrow">
              {text(
                locale,
                "LET GOOD THINGS FIND YOU",
                "دع الأشياء الجميلة تجدك",
              )}
            </p>
            <h2>
              {text(
                locale,
                "A little inspiration, from us to you.",
                "إلهامٌ صغير، منّا إليك.",
              )}
            </h2>
            <p>
              {text(
                locale,
                "New collections, thoughtful gift ideas, and stories from our houses.",
                "مجموعات جديدة وأفكار هدايا وحكايات من علاماتنا.",
              )}
            </p>
          </div>
          <div className="newsletter-action">
            <Link className="button outline" href={`/${locale}/shop`}>
              {text(locale, "Shop collections", "تسوّق المجموعات")}
            </Link>
            {preview ? (
              <span>
                {text(
                  locale,
                  "Our collection is taking shape. Come explore.",
                  "مجموعتنا تتشكّل. اكتشفها معنا.",
                )}
              </span>
            ) : null}
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link href={`/${locale}`}>
              <Wordmark />
            </Link>
            <p>
              {text(
                locale,
                "Fragrance, style and meaningful gifts. Rooted in Arabian heritage, chosen for modern life.",
                "عطور وأزياء وهدايا تحمل معنى. من أصالة التراث العربي إلى تفاصيل حياتك.",
              )}
            </p>
            <span className="footer-location">
              {text(
                locale,
                "Inspired by Arabian culture",
                "من وحي الثقافة العربية",
              )}
            </span>
          </div>
          <div>
            <h3>{text(locale, "Explore", "اكتشف")}</h3>
            {nav
              .filter((n) => n.slug !== "shop" && n.slug !== "brands")
              .map((n) => (
                <Link key={n.slug} href={`/${locale}/${n.slug}`}>
                  {locale === "ar" ? n.ar : n.en}
                </Link>
              ))}
          </div>
          <div>
            <h3>{text(locale, "We’re here to help", "نحن هنا لمساعدتك")}</h3>
            {whatsapp && (
              <a href={`https://wa.me/${whatsapp}`} rel="noreferrer">
                {text(locale, "Ask on WhatsApp", "تواصل عبر واتساب")}
              </a>
            )}
            {[
              ["contact", "Contact us", "تواصل معنا"],
              ["international", "International gifts", "الهدايا الدولية"],
              ["locations", "Plan by city", "اختر المدينة"],
              ["gift-builder", "Design a gift", "نسّق هدية"],
              ["delivery", "Delivery", "التوصيل"],
              ["returns", "Returns & exchanges", "الإرجاع والاستبدال"],
              ["size-guide", "Size guide", "دليل المقاسات"],
              ["faq", "Common questions", "الأسئلة الشائعة"],
            ].map(([slug, en, ar]) => (
              <Link href={`/${locale}/${slug}`} key={slug}>
                {text(locale, en, ar)}
              </Link>
            ))}
          </div>
          <div>
            <h3>{text(locale, "Our world", "عالمنا")}</h3>
            {[
              ["about", "Our story", "حكايتنا"],
              ["brands", "Our houses", "علاماتنا"],
              ["journal", "The journal", "المجلّة"],
              ["research", "Research library", "المكتبة البحثية"],
              ["answers", "Buying questions", "أسئلة الشراء"],
              ["glossary", "Arabian gift glossary", "دليل مصطلحات الهدايا"],
              ["corporate-gifting", "Corporate gifting", "هدايا الشركات"],
            ].map(([slug, en, ar]) => (
              <Link href={`/${locale}/${slug}`} key={slug}>
                {text(locale, en, ar)}
              </Link>
            ))}
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getUTCFullYear()} Arabian SouQ</span>
          <div>
            <Measurement />
            <Link href={`/${locale}/privacy`}>
              {text(locale, "Privacy", "الخصوصية")}
            </Link>
            <Link href={`/${locale}/terms`}>
              {text(locale, "Terms", "الشروط")}
            </Link>
          </div>
          <span>
            {text(locale, "Made for meaningful moments.", "للحظات التي تستحق.")}
          </span>
        </div>
      </footer>
    </>
  );
}
