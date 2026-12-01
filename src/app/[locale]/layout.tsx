import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CartProvider } from "@/components/cart-provider";
import { SiteShell } from "@/components/site-shell";
import { isLocale } from "@/lib/catalog";
import { getSiteUrl, launchReady, safeJsonLd } from "@/lib/site";
import { getCommerceStatus } from "@/lib/commerce/shopify";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/noto-sans-arabic/arabic-400.css";
import "@fontsource/noto-sans-arabic/arabic-600.css";
import "../globals.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: "Arabian SouQ | The art of Arabian living",
      template: "%s | Arabian SouQ",
    },
    description:
      "Discover Arabian fragrances, jewellery, fashion and meaningful gifts from Al Mutalib, 10 Stone and Al Rida.",
    robots: launchReady()
      ? { index: true, follow: true }
      : { index: false, follow: false },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/icon.svg" },
  };
}
export function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "en" }];
}
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Arabian SouQ",
    url: getSiteUrl(),
  };
  return (
    <html
      data-scroll-behavior="smooth"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
        />
        <CartProvider>
          <SiteShell locale={locale} preview={!getCommerceStatus().configured}>
            {children}
          </SiteShell>
        </CartProvider>
      </body>
    </html>
  );
}
