import type { NextConfig } from "next";
import { canonicalAliasRedirects } from "./src/lib/site";

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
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
            value: `default-src 'self'; script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.public.blob.vercel-storage.com; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://checkout.stripe.com; object-src 'none'`,
          },
        ],
      },
    ];
  },
};
export default config;
