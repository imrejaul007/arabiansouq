import { GuideLinks } from "@/components/collection-guide-links";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { buyingBook as book } from "@/lib/content/gift-guidebooks";
import { guidebookMetadata, GuidebookIndex } from "@/components/gift-guidebook";
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return guidebookMetadata(locale, book);
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <GuidebookIndex locale={locale} book={book} />
      <div className="container page-section">
        <GuideLinks locale={locale} />
      </div>
    </>
  );
}
