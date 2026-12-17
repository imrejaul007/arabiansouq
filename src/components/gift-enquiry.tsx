import { chatNumber } from "@/lib/enquiry-chat";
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
  question,
  pack,
  received,
  service,
  initialMessage,
}: {
  locale: Locale;
  received?: boolean;
  initialMessage?: string;
  pack?: { slug: string; title: string; unitPrice?: number };
} & (
  | { guide?: GiftGuide; design?: never; service?: never; question?: never }
  | { guide?: never; design?: never; service: GiftService; question?: never }
  | {
      question?: never;
      design: { slug: string; title: string; exampleQuestion: string };
      guide?: never;
      service?: never;
    }
  | {
      question: { slug: string; title: string };
      guide?: never;
      design?: never;
      service?: never;
    }
)) {
  if (!isDatabaseConfigured()) return null;
  const topic = (item: GiftGuide) => ({
    slug: item.slug,
    title: item.title[locale],
  });
  const selected = pack
    ? { kind: "pack" as const, ...pack }
    : question
      ? { kind: "question" as const, ...question }
      : design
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
      whatsapp={chatNumber(process.env.PUBLIC_WHATSAPP_NUMBER)}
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
