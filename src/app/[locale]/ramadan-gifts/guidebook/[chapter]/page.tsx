import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { ramadanBook as book } from "@/lib/content/gift-guidebooks";
import {
  guidebookMetadata,
  GuidebookChapter,
} from "@/components/gift-guidebook";
type Props = { params: Promise<{ locale: string; chapter: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale, chapter: slug } = await params;
  const chapter = book.chapters.find((c) => c.slug === slug);
  if (!isLocale(locale) || !chapter) notFound();
  return guidebookMetadata(locale, book, chapter);
}
export default async function Page({ params }: Props) {
  const { locale, chapter: slug } = await params;
  const chapter = book.chapters.find((c) => c.slug === slug);
  if (!isLocale(locale) || !chapter) notFound();
  return <GuidebookChapter locale={locale} book={book} chapter={chapter} />;
}
