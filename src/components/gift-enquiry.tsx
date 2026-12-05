import { randomUUID } from "node:crypto";
import type { Locale } from "@/lib/i18n";
import { isDatabaseConfigured } from "@/lib/db";
import type { GiftGuide } from "@/lib/content/gift-guide-types";
import { giftServices, type GiftService } from "@/lib/gift-services";
import { giftGuides } from "@/lib/gift-guides";
import { GiftEnquiryForm } from "./gift-enquiry-form";

export function GiftEnquiry({
  locale,
  guide,
  design,
  received,
  service,
  initialMessage,
}: {
  locale: Locale;
  received?: boolean;
  initialMessage?: string;
} & (
  | { guide?: GiftGuide; design?: never; service?: never }
  | { guide?: never; design?: never; service: GiftService }
  | {
      design: { slug: string; title: string; exampleQuestion: string };
      guide?: never;
      service?: never;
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
      : service
        ? {
            kind: "service" as const,
            slug: service,
            title: giftServices[service].title[locale],
          }
        : undefined;
  return (
    <GiftEnquiryForm
      key={JSON.stringify([selected?.slug, initialMessage, received])}
      locale={locale}
      initialRequestId={randomUUID()}
      received={received}
      initialMessage={initialMessage}
      topic={selected}
      topics={selected ? undefined : giftGuides.map(topic)}
    />
  );
}
