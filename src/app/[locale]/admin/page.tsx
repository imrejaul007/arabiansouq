import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { AdminStudio } from "@/components/admin-studio";
import { adminViewFromSearch } from "@/lib/admin/admin-view";
import { getAdminStatus, getCurrentAdminSession } from "@/lib/admin";
export const metadata = {
  title: "Commerce Studio",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";
export default async function Admin({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ locale }, search] = await Promise.all([params, searchParams]);
  if (!isLocale(locale)) notFound();
  const [status, session] = await Promise.all([
    getAdminStatus(),
    getCurrentAdminSession(),
  ]);
  return (
    <AdminStudio
      locale={locale}
      {...status}
      authenticated={Boolean(session)}
      {...adminViewFromSearch(search)}
    />
  );
}
