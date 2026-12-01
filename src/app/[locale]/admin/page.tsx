import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { AdminStudio } from "@/components/admin-studio";
import {
  getAdminStatus,
  getCurrentAdminSession,
  nativeAdminLinks,
} from "@/lib/admin";
import { getCommerceStatus } from "@/lib/commerce/shopify";
export const metadata = {
  title: "Commerce Studio",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";
export default async function Admin({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const status = getAdminStatus();
  const session = await getCurrentAdminSession();
  return (
    <AdminStudio
      locale={locale}
      {...status}
      authenticated={Boolean(session)}
      nativeLinks={session ? nativeAdminLinks() : null}
      checkoutConfigured={getCommerceStatus().checkoutEnabled}
    />
  );
}
