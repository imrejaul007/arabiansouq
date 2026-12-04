import { randomUUID } from "node:crypto";
import type { Locale } from "@/lib/i18n";
import { isDatabaseConfigured } from "@/lib/db";
import type { GiftGuide } from "@/lib/content/gift-guide-types";
import { giftGuides } from "@/lib/gift-guides";
import { GiftEnquiryForm } from "./gift-enquiry-form";

export function GiftEnquiry({
  locale,
  guide,
  received,
}: {
  locale: Locale;
  guide?: GiftGuide;
  received?: boolean;
}) {
  if (!isDatabaseConfigured()) return null;
  const topic = (item: GiftGuide) => ({
    slug: item.slug,
    title: item.title[locale],
  });
  return (
    <GiftEnquiryForm
      key={guide?.slug || "contact"}
      locale={locale}
      initialRequestId={randomUUID()}
      received={received}
      topic={guide ? topic(guide) : undefined}
      topics={guide ? undefined : giftGuides.map(topic)}
    />
  );
}
