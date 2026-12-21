"use client";
import { briefChat } from "@/lib/enquiry-chat";
import { measure } from "./measurement";

import { plannedTotal } from "@/lib/shopping";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import {
  briefLabels,
  giftServices,
  type GiftService,
} from "@/lib/gift-services";
import styles from "./gift-enquiry-form.module.css";

type Topic = { slug: string; title: string };
type Props = {
  whatsapp?: string;
  locale: Locale;
  initialRequestId: string;
  topic?: Topic &
    (
      | { kind: "guide" | "question" }
      | { kind: "pack"; unitPrice?: number }
      | { kind: "design"; exampleQuestion: string }
      | { kind: "service"; slug: GiftService }
    );
  topics?: Topic[];
  received?: boolean;
  initialMessage?: string;
};

export function GiftEnquiryForm({
  whatsapp,
  locale,
  initialRequestId,
  topic,
  topics,
  received = false,
  initialMessage,
}: Props) {
  const t = (en: string, ar: string) => (locale === "ar" ? ar : en);
  const design = topic?.kind === "design" ? topic : undefined;
  const service = topic?.kind === "service" ? topic.slug : undefined;
  const pack = topic?.kind === "pack";
  const corporate = service === "corporate-gifting";
  const [order, setOrder] = useState(pack);
  const [quantity, setQuantity] = useState(pack ? "1" : "");
  const [unit, setUnit] = useState("");
  const estimate = plannedTotal(
    quantity,
    topic?.kind === "pack" ? (topic.unitPrice?.toFixed(2) ?? "") : unit,
  );
  const [message, setMessage] = useState(initialMessage ?? "");
  const limit = corporate || pack ? 700 : 1000;
  const topicField = topic?.kind ?? "guide";
  const [status, setStatus] = useState<"idle" | "sending" | "received">(
    received ? "received" : "idle",
  );
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const busy = useRef(false);
  const lastAttempt = useRef<{ id: string; payload: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = new FormData(event.currentTarget);
    const payload = {
      locale,
      [topicField]: String(form.get(topicField) || ""),
      email: String(form.get("email") || "").trim(),
      message: String(form.get("message") || "").trim(),
      ...(pack ? { intent: String(form.get("intent")) } : {}),
      ...(corporate || pack
        ? Object.fromEntries(
            Object.keys(briefLabels).map((key) => [
              key,
              String(form.get(key) ?? "").trim(),
            ]),
          )
        : {}),
    };
    const serialized = JSON.stringify(payload);
    const previous = lastAttempt.current;
    const id = !previous
      ? initialRequestId
      : previous.payload === serialized
        ? previous.id
        : crypto.randomUUID();
    lastAttempt.current = { id, payload: serialized };
    busy.current = true;
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/gift-enquiries", {
        method: "POST",
        signal: AbortSignal.timeout(25000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId: id, ...payload }),
      });
      if (res.ok && (await res.json()).received === true) {
        if (payload.intent === "order") setReference("ASQ-" + id.toUpperCase());
        lastAttempt.current = null;
        measure("generate_lead");
        setStatus("received");
        return;
      }
      if (res.status === 409) {
        lastAttempt.current = { id: crypto.randomUUID(), payload: serialized };
      }
      setError(
        res.status === 429
          ? t(
              "You’ve sent several enquiries. Please try again later.",
              "أرسلت عدة استفسارات. يرجى المحاولة لاحقاً.",
            )
          : res.status === 400
            ? t(
                "Please check the topic, email address and message.",
                "يرجى مراجعة موضوع الاستفسار والبريد الإلكتروني والرسالة.",
              )
            : t(
                "We couldn’t confirm receipt. Your details are still here so you can retry.",
                "تعذّر تأكيد استلام استفسارك. بياناتك ما زالت في النموذج ويمكنك إعادة المحاولة.",
              ),
      );
    } catch {
      setError(
        t(
          "We couldn’t confirm receipt. Check your connection and try again.",
          "تعذّر تأكيد الاستلام. تحقّق من اتصالك وحاول مرة أخرى.",
        ),
      );
    } finally {
      busy.current = false;
    }
    setStatus("idle");
  }

  return (
    <section
      className={styles.panel}
      id="gift-enquiry"
      aria-labelledby="gift-enquiry-title"
    >
      <h2 id="gift-enquiry-title">
        {pack
          ? t("Request an order or ask a question", "اطلب المنتج أو أرسل سؤالاً")
          : service
            ? giftServices[service].title[locale]
            : topic?.kind === "question"
              ? t("Ask about your item or order", "استفسر عن قطعتك أو طلبك")
              : design
                ? t(
                    "Ask about this gift-box design",
                    "استفسر عن تصميم صندوق الهدية",
                  )
                : t("Ask about a gift", "استفسر عن هدية")}
      </h2>
      {(design || topic?.kind === "question") && (
        <p className={styles.topic}>{topic?.title}</p>
      )}
      {status === "received" ? (
        <p role="status">
          {reference && (
            <>
              <strong>
                {t("Online order reference", "مرجع الطلب الإلكتروني")}{" "}
                <bdi>{reference}</bdi>
              </strong>
              <br />
              {t(
                "Save this reference for changes or cancellation.",
                "احتفظ بهذا المرجع للتعديل أو الإلغاء.",
              )}
              <br />
            </>
          )}
          {pack
            ? t(
                "We received your request. Our team can reply by email. Your order is only confirmed after we agree on stock, delivery and the final total. No payment has been taken.",
                "استلمنا طلبك ويمكن لفريقنا الرد عبر البريد الإلكتروني. نؤكد الطلب بعد الاتفاق على التوفر والتوصيل والمبلغ الإجمالي. لم يتم تحصيل أي مبلغ.",
              )
            : t(
                "Your enquiry has reached Arabian Souq. The team can reply to the email address you provided.",
                "وصل استفسارك إلى السوق العربي. يمكن للفريق الردّ على عنوان البريد الإلكتروني الذي أدخلته.",
              )}
        </p>
      ) : (
        <>
          <p>
            {pack
              ? t(
                  "We’ll check the selected option, quantity and delivery city before confirming availability and the final total by email.",
                  "سنتحقق من الخيار المحدد والكمية ومدينة التوصيل قبل تأكيد التوفر والمبلغ الإجمالي عبر البريد الإلكتروني.",
                )
              : service
                ? giftServices[service].description[locale]
                : topic?.kind === "question"
                  ? t(
                      "Add the item name, product link or order reference so we can check the right item. You can edit the request below.",
                      "أضف اسم القطعة أو رابطها أو مرجع الطلب حتى نتحقّق من التفاصيل الصحيحة. يمكنك تعديل نص الاستفسار أدناه.",
                    )
                  : design
                    ? t(
                        "Which details would help you decide? The design name is included with your enquiry.",
                        "ما التفاصيل التي تودّ معرفتها قبل الاختيار؟ يُرفق اسم التصميم باستفسارك تلقائياً.",
                      )
                    : t(
                        "Tell us who the gift is for and what you’d like to know. If a particular gift box caught your eye, you can also ask about it from its design page.",
                        "أخبرنا لمن تختار الهدية وما الذي تودّ معرفته. وإذا لفت نظرك صندوق معيّن، يمكنك الاستفسار عنه من صفحة تصميمه.",
                      )}
          </p>
          <form
            method="post"
            action="/api/gift-enquiries"
            onSubmit={submit}
            aria-busy={status === "sending"}
          >
            <input type="hidden" name="requestId" value={initialRequestId} />
            <input type="hidden" name="locale" value={locale} />
            {topic ? (
              <>
                <input type="hidden" name={topicField} value={topic.slug} />
                {!design && !service && topic.kind !== "question" && (
                  <p className={styles.topic}>{topic.title}</p>
                )}
              </>
            ) : (
              <label>
                {t("Which gift are you interested in?", "أي هدية تهمّك؟")}
                <select name="guide" required defaultValue="">
                  <option value="" disabled>
                    {t("Choose a gift guide", "اختر دليل هدايا")}
                  </option>
                  {topics?.map((entry) => (
                    <option key={entry.slug} value={entry.slug}>
                      {entry.title}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {pack && (
              <label>
                {t("How can we help?", "كيف يمكننا مساعدتك؟")}
                <select
                  name="intent"
                  defaultValue="order"
                  onChange={(event) => setOrder(event.target.value === "order")}
                >
                  <option value="order">
                    {t(
                      "Online order for confirmation",
                      "طلب إلكتروني بانتظار التأكيد",
                    )}
                  </option>
                  <option value="question">
                    {t("Ask a question", "استفسار")}
                  </option>
                </select>
              </label>
            )}
            <label>
              {t("Email for our reply", "البريد الإلكتروني للردّ")}
              <input
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                maxLength={254}
                required
              />
            </label>
            {(corporate || pack) && (
              <fieldset className={styles.brief}>
                <legend>
                  {pack
                    ? t("Quantity and delivery", "الكمية والتوصيل")
                    : t("Gift brief (optional)", "تفاصيل الهدية (اختياري)")}
                </legend>
                <label>
                  {pack
                    ? t("Quantity", "الكمية")
                    : briefLabels.quantity[locale]}
                  <input
                    type="number"
                    name="quantity"
                    required={order}
                    defaultValue={pack ? "1" : undefined}
                    onChange={(e) => setQuantity(e.target.value)}
                    min="1"
                    max="9999999"
                    step="1"
                  />
                </label>
                {!pack && (
                  <label>
                    {briefLabels.unitBudget[locale]}
                    <input
                      type="number"
                      name="unitBudget"
                      onChange={(e) => setUnit(e.target.value)}
                      min="0.01"
                      max="9999999.99"
                      step="0.01"
                    />
                  </label>
                )}
                <label>
                  {briefLabels.city[locale]}
                  <input
                    name="city"
                    required={order}
                    autoComplete="address-level2"
                    maxLength={90}
                    dir="auto"
                  />
                </label>
                <label>
                  {briefLabels.requestedDate[locale]}{" "}
                  {t("(optional)", "(اختياري)")}
                  <input name="requestedDate" type="date" />
                </label>
                <output aria-live="polite">
                  {estimate !== null && (
                    <>
                      {pack
                        ? t(
                            "Estimated item subtotal before delivery and any applicable taxes. We’ll confirm the final quote.",
                            "المجموع التقديري للقطع قبل التوصيل وأي ضرائب مستحقة. سنؤكد السعر النهائي.",
                          )
                        : t(
                            "Your planned budget, before extras. This is an estimate only.",
                            "ميزانيتك التقديرية قبل الإضافات وليست عرض سعر.",
                          )}{" "}
                      <bdi>
                        {new Intl.NumberFormat(locale, {
                          style: "currency",
                          currency: "AED",
                        }).format(estimate)}
                      </bdi>
                    </>
                  )}
                </output>
              </fieldset>
            )}
            <div
              className="choices"
              aria-label={t("Add a request", "أضف طلباً")}
            >
              {[
                [
                  "Gift wrap",
                  "تغليف",
                  "Please confirm wrapping options and fees.",
                  "يرجى توضيح خيارات التغليف وتكلفتها.",
                ],
                [
                  "Arabic card",
                  "بطاقة عربية",
                  "Can I include a handwritten Arabic card?",
                  "هل يمكن إضافة بطاقة بخط اليد بالعربية؟",
                ],
                [
                  "Delivery date",
                  "موعد التوصيل",
                  "Please check the earliest arrival date.",
                  "يرجى تأكيد أقرب موعد للوصول.",
                ],
                ...(corporate
                  ? [
                      [
                        "Logo proof",
                        "نموذج الشعار",
                        "Can I review a logo proof and sample before approval?",
                        "هل يمكن مراجعة نموذج الشعار وعينة قبل الاعتماد؟",
                      ],
                      [
                        "Multiple locations",
                        "عدة وجهات",
                        "Please quote separate deliveries.",
                        "أرغب في عرض سعر للتوصيل إلى عدة وجهات.",
                      ],
                    ]
                  : []),
              ].map(([en, ar, e, a]) => {
                const line = t(e, a);
                const next = [message.trimEnd(), line]
                  .filter(Boolean)
                  .join("\n");
                return (
                  <button
                    key={en}
                    type="button"
                    disabled={message.includes(line) || next.length > limit}
                    onClick={() => setMessage(next)}
                  >
                    + {t(en, ar)}
                  </button>
                );
              })}
            </div>
            <label>
              {order
                ? t("Order notes (optional)", "ملاحظات الطلب (اختياري)")
                : t("Your question (optional)", "سؤالك (اختياري)")}
              <textarea
                name="message"
                dir="auto"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={limit}
                aria-describedby={
                  design ? "design-example-question" : undefined
                }
              />
            </label>
            {design && (
              <p id="design-example-question">
                <strong>{t("Example question", "مثال على سؤال")}</strong>
                <br />
                {design.exampleQuestion}
              </p>
            )}
            <p className={styles.notice}>
              {order ? (
                <>
                  {t(
                    "We save your order for review. Submitting it does not take payment or reserve stock. Please review our ",
                    "نحفظ طلبك للمراجعة دون خصم أي مبلغ أو حجز مخزون. راجع ",
                  )}
                  <Link href={`/${locale}/terms`}>
                    {t("order terms", "شروط الطلب")}
                  </Link>
                  {" · "}
                  <Link href={`/${locale}/delivery`}>
                    {t("delivery", "التوصيل")}
                  </Link>
                  {" · "}
                  <Link href={`/${locale}/returns`}>
                    {t("returns", "الإرجاع")}
                  </Link>
                  {" · "}
                </>
              ) : (
                t(
                  "Arabian Souq saves this enquiry to answer your question. No payment or reservation is involved.",
                  "يحفظ السوق العربي استفسارك للردّ على سؤالك. لا يترتّب على الاستفسار دفع أو حجز.",
                )
              )}{" "}
              <Link href={`/${locale}/privacy#gift-enquiry-privacy`}>
                {t("Privacy information", "معلومات الخصوصية")}
              </Link>
            </p>
            {error && <p role="alert">{error}</p>}
            <button className="button dark" disabled={status === "sending"}>
              {status === "sending"
                ? t("Sending…", "جارٍ الإرسال…")
                : order
                  ? t(
                      "Submit online order for confirmation",
                      "أرسل الطلب الإلكتروني للتأكيد",
                    )
                  : pack
                    ? t("Send product enquiry", "أرسل استفسار المنتج")
                    : t("Send gift enquiry", "أرسل الاستفسار")}
            </button>
            {whatsapp && (
              <div>
                <p className={styles.notice}>
                  {t(
                    "Prefer WhatsApp? Open a draft with your selection, brief and message. Your reply email is excluded. Review it in WhatsApp before sending. This option skips the website form.",
                    "تفضّل واتساب؟ افتح مسودة تتضمن اختيارك وتفاصيل الطلب ورسالتك دون حقل البريد الإلكتروني. راجعها في واتساب قبل إرسالها. لن يُرسل نموذج الموقع.",
                  )}
                </p>
                <button
                  type="button"
                  className="button outline"
                  disabled={status === "sending"}
                  data-track="brief-whatsapp"
                  onClick={(event) => {
                    const form = event.currentTarget.form;
                    if (!form) return;
                    const values = new FormData(form);
                    const title =
                      topic?.title ||
                      topics?.find((g) => g.slug === values.get("guide"))
                        ?.title ||
                      t("Arabian SouQ gifts", "هدايا السوق العربي");
                    const link = briefChat(
                      whatsapp,
                      locale,
                      title,
                      values,
                      pack,
                    );
                    if (link)
                      window.open(link, "_blank", "noopener,noreferrer");
                  }}
                >
                  {t("Review in WhatsApp", "راجع في واتساب")}
                </button>
              </div>
            )}
          </form>
        </>
      )}
    </section>
  );
}
