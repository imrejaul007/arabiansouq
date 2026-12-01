import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { AdminStudio } from "@/components/admin-studio";
import { getAdminStatus, getCurrentAdminSession } from "@/lib/admin";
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
  const [status, session] = await Promise.all([
    getAdminStatus(),
    getCurrentAdminSession(),
  ]);
  return (
    <AdminStudio locale={locale} {...status} authenticated={Boolean(session)} />
  );
}
