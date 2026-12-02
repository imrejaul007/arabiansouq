import type { Metadata } from "next";
import type { Locale } from "./catalog";

export const siteName = "Arabian SouQ";
type SiteEnvironment = Record<string, string | undefined>;

function configuredOrigin(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      (url.protocol !== "https:" && !(local && url.protocol === "http:"))
    )
      return null;
    return url.origin;
  } catch {
    return null;
  }
}

/** Invalid settings cannot turn into a non-web canonical or hide a valid fallback. */
export function getSiteUrl(env: SiteEnvironment = process.env): string {
  for (const value of [
    env.APP_URL,
    env.NEXT_PUBLIC_SITE_URL,
    env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
  ]) {
    const origin = configuredOrigin(value);
    if (origin) return origin;
  }
  return "http://localhost:3000";
}

export function isPublicSiteOrigin(value: string): boolean {
  const origin = configuredOrigin(value);
  if (!origin) return false;
  const url = new URL(origin);
  return (
    url.protocol === "https:" &&
    !url.port &&
    url.hostname.includes(".") &&
    !/^\d+(?:\.\d+){3}$/.test(url.hostname) &&
    !url.hostname.startsWith("[") &&
    !["localhost", "local", "internal", "invalid"].some(
      (suffix) =>
        url.hostname === suffix || url.hostname.endsWith(`.${suffix}`),
    )
  );
}

/** A production flag must never make a staging URL or local preview indexable. */
export function launchReady(env: SiteEnvironment = process.env): boolean {
  return (
    env.LAUNCH_READY === "true" &&
    isPublicSiteOrigin(getSiteUrl(env)) &&
    env.NODE_ENV !== "development" &&
    env.VERCEL_ENV !== "preview" &&
    env.VERCEL_ENV !== "development" &&
    (env.VERCEL !== "1" || env.VERCEL_ENV === "production")
  );
}

type PageMetadataOptions = {
  image?: string | null;
  imageAlt?: string;
  type?: "website" | "article";
  includeLanguageAlternates?: boolean;
  absoluteTitle?: boolean;
};

export function pageMetadata(
  locale: Locale,
  title: string,
  description: string,
  path = "",
  options: PageMetadataOptions = {},
): Metadata {
  const base = getSiteUrl();
  const brandedTitle = `${title} | ${siteName}`;
  const image = {
    url: new URL(options.image || "/images/hero.webp", base).toString(),
    alt:
      options.imageAlt ||
      text(
        locale,
        "Arabian SouQ — the art of Arabian living",
        "السوق العربي — فنّ الحياة العربية",
      ),
    ...(!options.image ? { width: 1536, height: 1024 } : {}),
  };
  return {
    title: options.absoluteTitle ? { absolute: brandedTitle } : title,
    description,
    alternates: {
      canonical: `${base}/${locale}${path}`,
      ...(options.includeLanguageAlternates !== false
        ? {
            languages: {
              ar: `${base}/ar${path}`,
              en: `${base}/en${path}`,
              "x-default": `${base}/ar${path}`,
            },
          }
        : {}),
    },
    openGraph: {
      title: brandedTitle,
      description,
      url: `${base}/${locale}${path}`,
      siteName,
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: locale === "ar" ? "en_AE" : "ar_AE",
      type: options.type || "website",
      images: options.image === null ? [] : [image],
    },
    twitter: {
      card: options.image === null ? "summary" : "summary_large_image",
      title: brandedTitle,
      description,
      images: options.image === null ? [] : [image],
    },
  };
}
export function safeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
export function text(locale: Locale, en: string, ar: string) {
  return locale === "ar" ? ar : en;
}

/** Only explicitly configured production aliases may redirect to the store. */
export function canonicalAliasRedirects(env: SiteEnvironment = process.env) {
  if (env.VERCEL_ENV !== "production") return [];
  const base = getSiteUrl(env);
  if (!isPublicSiteOrigin(base)) return [];
  const canonical = new URL(base).hostname;
  const aliases = new Set(
    (env.STORE_ALIAS_HOSTS || "")
      .split(",")
      .map((host) => host.trim().toLowerCase())
      .filter(
        (host) =>
          /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(host) &&
          isPublicSiteOrigin(`https://${host}`) &&
          host !== canonical,
      ),
  );
  return [...aliases].flatMap((host) =>
    ["/ar/:path*", "/en/:path*", "/"].map((source) => ({
      source,
      has: [{ type: "host" as const, value: host.replace(/\./g, "\\\\.") }],
      destination: source === "/" ? `${base}/ar` : `${base}${source}`,
      permanent: false,
    })),
  );
}
