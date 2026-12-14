"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { Locale } from "@/lib/catalog";
import type { EditablePage } from "@/lib/content-store";
import {
  policyPrompts,
  isPolicyKey,
  type PolicyKey,
} from "@/lib/admin/admin-view";
import { text } from "@/lib/site";

const pageLabels: Record<string, { en: string; ar: string }> = {
  about: { en: "About the store", ar: "عن المتجر" },
  contact: { en: "Business & contact details", ar: "بيانات التاجر والتواصل" },
  delivery: { en: "Delivery policy", ar: "سياسة التوصيل" },
  returns: { en: "Returns policy", ar: "سياسة الإرجاع" },
  privacy: { en: "Privacy policy", ar: "سياسة الخصوصية" },
  terms: { en: "Terms of sale", ar: "شروط البيع" },
  "size-guide": { en: "Size guide", ar: "دليل المقاسات" },
  care: { en: "Product care", ar: "العناية بالمنتجات" },
  faq: { en: "Common questions", ar: "الأسئلة الشائعة" },
  "corporate-gifting": { en: "Corporate gifting", ar: "هدايا الشركات" },
};

function errorText(locale: Locale, code: string) {
  if (code === "STALE_RECORD")
    return text(
      locale,
      "This page changed while you were editing. Reload the saved pages before applying your changes again.",
      "تغيّرت هذه الصفحة أثناء التحرير. أعد تحميل الصفحات المحفوظة قبل تطبيق تعديلاتك من جديد.",
    );
  if (code === "UNAUTHORIZED")
    return text(
      locale,
      "Your session ended. Sign in again to save changes.",
      "انتهت الجلسة. سجّل الدخول من جديد لحفظ التغييرات.",
    );
  if (code === "INVALID_INPUT")
    return text(
      locale,
      "Check both languages and the length of your text. Publishing requires your own reviewed content in both languages; the supplied preview copy cannot be published unchanged.",
      "تحقّق من اللغتين وطول النص. يتطلّب النشر محتوى راجعته واعتمدته باللغتين؛ لا يمكن نشر نص المعاينة المرفق دون تعديل.",
    );
  return text(
    locale,
    "The pages could not be saved or loaded. Your text is still in the editor. Please retry.",
    "تعذّر حفظ الصفحات أو تحميلها. ما زال النص في المحرّر. حاول مجدداً.",
  );
}

export function AdminPages({
  locale,
  initialPolicy,
}: {
  locale: Locale;
  initialPolicy?: PolicyKey;
}) {
  const [pages, setPages] = useState<EditablePage[]>([]);
  const [selected, setSelected] = useState<string>(initialPolicy ?? "contact");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [expired, setExpired] = useState(false);
  const [editorKey, setEditorKey] = useState(0);
  const page = pages.find((item) => item.slug === selected);

  const load = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");
    setSaved(false);
    try {
      const response = await fetch("/api/admin/pages", {
        cache: "no-store",
        signal,
      });
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 401) setExpired(true);
        throw new Error(data?.code || "UNAVAILABLE");
      }
      if (!Array.isArray(data.pages)) throw new Error("UNAVAILABLE");
      setPages(data.pages);
      setEditorKey((key) => key + 1);
    } catch (failure) {
      if (signal?.aborted) return;
      setError(failure instanceof Error ? failure.message : "UNAVAILABLE");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!page || busy) return;
    const form = new FormData(event.currentTarget);
    const payload = {
      slug: page.slug,
      title: {
        en: String(form.get("title.en") || ""),
        ar: String(form.get("title.ar") || ""),
      },
      body: {
        en: String(form.get("body.en") || ""),
        ar: String(form.get("body.ar") || ""),
      },
      published: form.get("published") === "on",
      expectedUpdatedAt: page.updatedAt,
    };
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      const response = await fetch("/api/admin/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 401) setExpired(true);
        throw new Error(data?.code || "UNAVAILABLE");
      }
      setPages((current) =>
        current.map((item) =>
          item.slug === data.page.slug ? data.page : item,
        ),
      );
      setSaved(true);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "UNAVAILABLE");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="admin-panel" aria-labelledby="pages-editor-heading">
      <div className="admin-panel-heading">
        <h2 id="pages-editor-heading">
          {text(
            locale,
            "Store information & policies",
            "معلومات المتجر وسياساته",
          )}
        </h2>
        <button
          className="button outline small"
          type="button"
          disabled={busy || loading}
          onClick={() => void load()}
        >
          {text(locale, "Reload saved pages", "إعادة تحميل الصفحات المحفوظة")}
        </button>
      </div>
      <div className="admin-panel-body" style={{ display: "grid", gap: 18 }}>
        <p>
          {text(
            locale,
            "Write and review the actual business identity, contact details and operating policies in Arabic and English. Checkout and search indexing require published contact, delivery, returns, privacy and terms pages. The starting text is a draft and makes no business commitments.",
            "اكتب وراجع هوية التاجر الفعلية وبيانات التواصل وسياسات التشغيل بالعربية والإنجليزية. يتطلّب الدفع والفهرسة نشر صفحات التواصل والتوصيل والإرجاع والخصوصية والشروط. النص المبدئي مسودة لا تنشئ التزامات تجارية.",
          )}
        </p>
        <label className="field-label">
          {text(locale, "Page to edit", "الصفحة المراد تحريرها")}
          <select
            value={selected}
            disabled={busy || loading}
            onChange={(event) => {
              setSelected(event.target.value);
              setSaved(false);
              setError("");
            }}
          >
            {Object.entries(pageLabels).map(([slug, label]) => (
              <option key={slug} value={slug}>
                {label[locale]} ·{" "}
                {pages.find((item) => item.slug === slug)?.published
                  ? text(locale, "Published", "منشور")
                  : text(locale, "Draft", "مسودة")}
              </option>
            ))}
          </select>
        </label>
        {loading && (
          <p role="status">
            {text(
              locale,
              "Loading saved content…",
              "جارٍ تحميل المحتوى المحفوظ…",
            )}
          </p>
        )}
        {error && <p role="alert">{errorText(locale, error)}</p>}
        {expired && (
          <button
            className="button outline"
            type="button"
            onClick={() => window.location.reload()}
          >
            {text(locale, "Return to sign in", "العودة إلى تسجيل الدخول")}
          </button>
        )}
        {page && !loading && (
          <form
            key={`${page.slug}:${editorKey}`}
            onSubmit={save}
            style={{ display: "grid", gap: 20 }}
          >
            {isPolicyKey(page.slug) && (
              <p role="note">
                {policyPrompts[page.slug][locale === "ar" ? 1 : 0]}
              </p>
            )}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
                gap: 22,
              }}
            >
              {(["en", "ar"] as const).map((language) => (
                <fieldset
                  key={language}
                  dir={language === "ar" ? "rtl" : "ltr"}
                  lang={language}
                  disabled={busy || expired}
                  style={{
                    minWidth: 0,
                    border: 0,
                    margin: 0,
                    padding: 0,
                    display: "grid",
                    gap: 12,
                  }}
                >
                  <legend style={{ marginBottom: 12, fontWeight: 600 }}>
                    {language === "ar" ? "العربية" : "English"}
                  </legend>
                  <label className="field-label">
                    {language === "ar" ? "عنوان الصفحة" : "Page title"}
                    <input
                      name={`title.${language}`}
                      defaultValue={page.title[language]}
                      maxLength={160}
                      required
                    />
                  </label>
                  <label className="field-label">
                    {language === "ar" ? "نص الصفحة" : "Page body"}
                    <textarea
                      name={`body.${language}`}
                      defaultValue={page.body[language]}
                      rows={16}
                      maxLength={12000}
                    />
                  </label>
                </fieldset>
              ))}
            </div>
            <p>
              {text(
                locale,
                "Use plain text with a blank line between paragraphs. Include your real legal business name and customer contact information on the contact page. Each language supports up to 12,000 characters.",
                "استخدم نصاً عادياً وافصل بين الفقرات بسطر فارغ. اذكر الاسم القانوني الفعلي للتاجر وبيانات التواصل مع العملاء في صفحة التواصل. الحد الأقصى ١٢٬٠٠٠ حرف لكل لغة.",
              )}
            </p>
            <label style={{ display: "flex", alignItems: "start", gap: 10 }}>
              <input
                type="checkbox"
                name="published"
                defaultChecked={page.published}
                disabled={busy || expired}
                style={{ marginTop: 4 }}
              />
              {text(
                locale,
                "Publish on save: I have reviewed both languages and approve this content for customers.",
                "النشر عند الحفظ: راجعت اللغتين وأعتمد هذا المحتوى للعملاء.",
              )}
            </label>
            <p className="preview-note">
              {text(
                locale,
                "Saving with publishing unchecked removes this page’s published content. Unpublishing a required policy also pauses new checkout requests and search indexing until it is published again.",
                "الحفظ دون تحديد النشر يزيل المحتوى المنشور لهذه الصفحة. إلغاء نشر سياسة مطلوبة يوقف طلبات الدفع الجديدة والفهرسة حتى إعادة نشرها.",
              )}
            </p>
            <div
              style={{
                display: "flex",
                gap: 18,
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <button
                className="button dark"
                disabled={busy || expired}
                type="submit"
              >
                {busy
                  ? text(locale, "Saving…", "جارٍ الحفظ…")
                  : text(locale, "Save page", "حفظ الصفحة")}
              </button>
              {page.published && (
                <a
                  className="text-link"
                  href={`/${locale}/${page.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {text(locale, "View published page", "عرض الصفحة المنشورة")}
                </a>
              )}
              {saved && (
                <p role="status">
                  {page.published
                    ? text(
                        locale,
                        "Published in both languages.",
                        "نُشر باللغتين.",
                      )
                    : text(
                        locale,
                        "Draft saved. This content is not published.",
                        "حُفظت المسودة. هذا المحتوى غير منشور.",
                      )}
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
