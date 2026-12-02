import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Product } from "@/lib/catalog";
import { getStoreProduct } from "@/lib/store-catalog";
import {
  getResearchGuide,
  getResearchStructuredData,
  getResearchGroup,
  isReviewedResearchGuide,
} from "@/lib/research-library";
import {
  getSiteUrl,
  launchReady,
  pageMetadata,
  safeJsonLd,
  text,
} from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const guide = getResearchGuide(slug);
  if (!isLocale(locale) || !guide) return {};
  return {
    ...pageMetadata(
      locale,
      guide.title[locale],
      guide.excerpt[locale],
      `/research/${guide.slug}`,
      { image: guide.image, imageAlt: guide.title[locale], type: "article" },
    ),
    robots: {
      index: launchReady() && isReviewedResearchGuide(guide),
      follow: launchReady(),
    },
  };
}

export default async function ResearchArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  const guide = getResearchGuide(slug);
  if (!isLocale(locale) || !guide) notFound();
  const base = getSiteUrl();
  const url = `${base}/${locale}/research/${guide.slug}`;
  const related = guide.relatedGuides.flatMap((handle) => {
    const item = getResearchGuide(handle);
    return item &&
      (isReviewedResearchGuide(item) || !is¶»§q«^