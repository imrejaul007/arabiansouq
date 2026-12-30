import type { NextConfig } from "next";
import { canonicalAliasRedirects } from "./src/lib/site";

import { existsSync, readFileSync } from "node:fs";

const routeFile = "public/souq-recovery/routes.json";
const recovery =
  process.env.VERCEL_ENV === "production" && existsSync(routeFile);
const routes: Record<string, string> = recovery
  ? JSON.parse(readFileSync(routeFile, "utf8"))
  : {};

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
  async rewrites() {
    const entries = recovery
      ? {
          ...routes,
          "/robots.txt": "robots.txt",
          "/sitemap.xml": "sitemap.xml",
        }
      : {};
    return {
      beforeFiles: Object.entries(entries).map(([source, file]) => ({
        source,
        destination: "/souq-recovery/" + file,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      ...canonicalAliasRedirects(),
      { source: "/", destination: "/ar", permanent: false },
      { source: "/gifts", destination: "/ar/gifts", permanent: true },
      {
        source: "/gifts/:intent",
        destination: "/ar/gifts/:intent",
        permanent: true,
      },
      {
        source: "/gift-buying/:path*",
        destination: "/ar/gift-buying/:path*",
        permanent: true,
      },
      {
        source: "/ramadan-gifts/:path*",
        destination: "/ar/ramadan-gifts/:path*",
        permanent: true,
      },
      {
        source: "/gift-builder",
        destination: "/ar/gift-builder",
        permanent: true,
      },
      {
        source: "/corporate-gifting",
        destination: "/ar/corporate-gifting",
        permanent: true,
      },
      { source: "/admin", destination: "/en/admin", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: `default-src 'self'; script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.public.blob.vercel-storage.com; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://checkout.stripe.com${recovery ? " https://trade-enquiries.work848984.chatgpt.site" : ""}; object-src 'none'`,
          },
        ],
      },
      {
        source: "/api/analytics/frame",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'none'; frame-ancestors 'self'; base-uri 'none'; script-src 'self' 'unsafe-inline' https://connect.facebook.net https://www.googletagmanager.com https://analytics.tiktok.com; connect-src 'self' https://*.facebook.com https://*.facebook.net https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://analytics.tiktok.com; img-src data: https://*.facebook.com https://*.google-analytics.com https://*.googletagmanager.com https://analytics.tiktok.com",
          },
        ],
      },
    ];
  },
};
export default config;
