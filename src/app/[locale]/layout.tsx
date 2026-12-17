import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CartProvider } from "@/components/cart-provider";
import { SiteShell } from "@/components/site-shell";
import { isLocale } from "@/lib/catalog";
import { getSiteUrl, launchReady, safeJsonLd, text } from "@/lib/site";
import { getCommerceStatus } from "@/lib/commerce";
import { checkoutConfiguration } from "@/lib/commerce/settings";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/noto-sans-arabic/arabic-400.css";
import "@fontsource/noto-sans-arabic/arabic-600.css";
import "../globals.css";
import "../native-commerce.css";
import "../retail-storefront.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  // Publication is route-specific. Editorial does not depend on checkout or stock.
  const indexable = launchReady();
  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: "Arabian SouQ | Fragrance, Oud, Fashion & Gifts",
      template: "%s | Arabian SouQ",
    },
    description:
      "Discover Arabian fragrances, jewellery, fashion and meaningful gifts from Al Mutalib, 10 Stone and Al Rida.",
    robots: indexable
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
  const preview =
    !getCommerceStatus().checkoutEnabled ||
    !(await checkoutConfiguration()
      .then((c) => c.checkoutEnabled)
      .catch(() => false));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${getSiteUrl()}#organization`,
        name: "Arabian SouQ",
        alternateName: "السوق العربي",
        description: text(
          locale,
          "Bilingual shopping and gift guides for oud, fragrance, clothing and jewellery from Al Mutalib, Al Rida and 10 Stone.",
          "دليل تسوّق وهدايا باللغتين العربية والإنجليزية للعود والعطور والأزياء والمجوهرات من المطالب والرضا و10 ستون.",
        ),
        ...(/^\+[1-9]\d{7,14}$/.test(process.env.PUBLIC_WHATSAPP_NUMBER ?? "")
          ? {
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url:
                  "https://wa.me/" +
                  process.env.PUBLIC_WHATSAPP_NUMBER!.slice(1),
              },
            }
          : {}),
        url: getSiteUrl(),
      },
      {
        "@type": "WebSite",
        "@id": `${getSiteUrl()}#website`,
        name: "Arabian SouQ",
        alternateName: "السوق العربي",
        url: getSiteUrl(),
        inLanguage: ["ar", "en"],
        publisher: { "@id": `${getSiteUrl()}#organization` },
      },
    ],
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
          <SiteShell
            locale={locale}
            preview={preview}
            whatsapp={
              /^\+[1-9]\d{7,14}$/.test(process.env.PUBLIC_WHATSAPP_NUMBER ?? "")
                ? process.env.PUBLIC_WHATSAPP_NUMBER?.slice(1)
                : undefined
            }
          >
            {children}
          </SiteShell>
        </CartProvider>
      </body>
    </html>
  );
}
