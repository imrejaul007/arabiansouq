import type { Metadata } from "next";
import type { Locale } from "./catalog";

export const siteName = "Arabian SouQ";
export function getSiteUrl() {
  const raw =
    process.env.APP_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000");
  try {
    return new URL(raw).origin;
  } catch {
    return "http://localhost:3000";
  }
}
export const launchReady = () => process.env.LAUNCH_READY === "true";
export function pageMetadata(
  locale: Locale,
  title: string,
  description: string,
  path = "",
): Metadata {
  const base = getSiteUrl();
  return {
    title,
    description,
    alternates: {
      canonical: `${base}/${locale}${path}`,
      languages: {
        ar: `${base}/ar${path}`,
        en: `${base}/en${path}`,
        "x-default": `${base}/ar${path}`,
      },
    },
    openGraph: {
      title: `${title} | Arabian SouQ`,
      description,
      url: `${base}/${locale}${path}`,
      siteName,
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      type: "website",
      images: [
        {
          url: `${base}/images/hero.webp`,
          width: 1536,
          height: 1024,
          alt: "Arabian SouQ — the art of Arabian living",
        },
      ],
    },
  };
}
export function safeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
export function text(locale: Locale, en: string, ar: string) {
  return locale === "ar" ? ar : en;
}
