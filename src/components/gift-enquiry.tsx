import { randomUUID } from "node:crypto";
import type { Locale } from "@/lib/i18n";
import { isDatabaseConfigured } from "@/lib/db";
import type { GiftGuide } from "@/lib/content/gift-guide-types";
import { giftGuides } from "@/lib/gift-guides";
import { GiftEnquiryForm } from "./gift-enquiry-form";

export function GiftEnquiry({
  locale,
  guide,
  design,
  received,
}: {
  locale: Locale;
  received?: boolean;
} & (
  | { guide?: GiftGuide; design?: never }
  | {
      design: { slug: string; title: string; exampleQuestion: string };
      guide?: never;
    }
)) {
  if (!isDatabaseConfigured()) return null;
  const topic = (item: GiftGuide) => ({
    slug: item.slug,
    title: item.title[locale],
  });
  const selected = design
    ? { kind: "design" as const, ...design }
    : guide
      ? { kind: "guide" as const, ...topic(guide) }
      : undefined;
  return (
    <GiftEnquiryForm
      key={selected?.slug || "contact"}
      locale={locale}
      initialRequestId={randomUUID()}
      received={received}
      topic={selected}
      topics={selected ? undefined : giftGuides.map(topic)}
    />
  );
}
