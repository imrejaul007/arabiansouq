"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { categories, type Locale, type Localized } from "@/lib/catalog";
import type { EditorialEntry } from "@/lib/editorial-model";
import type { GuideSection } from "@/lib/editorial";
import { text } from "@/lib/site";

const blank = (): Localized => ({ en: "", ar: "" });
function fresh(): EditorialEntry {
  return {
    slug: "",
    kind: "guide",
    status: "draft",
    category: "gifts",
    title: blank(),
    excerpt: blank(),
    image: "/images/gifting.webp",
    readingMinutes: 5,
    sections: [{ heading: blank(), paragraphs: [blank()] }],
    relatedProducts: [],
    relatedGuides: [],
    relatedLinks: [],
    sources: [],
    publishedAt: null,
    updatedAt: null,
  };
}
function BilingualField({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: Localized;
  onChange: (value: Localized) => void;
  multiline?: boolean;
}) {
  return (
    <fieldset className="editorial-bilingual">
      <legend>{label}</legend>
      {(["en", "ar"] as const).map((language) => (
        <label key={language}>
          {language === "ar" ? "العربية" : "English"}
          {multiline ? (
            <textarea
              dir={language === "ar" ? "rtl" : "ltr"}
              lang={language}
              rows={4}
              value={value[language]}
              onChange={(event) =>
                onChange({ ...value, [language]: event.target.value })
              }
            />
          ) : (
            <input
              dir={language === "ar" ? "rtl" : "ltr"}
              lang={language}
              value={value[language]}
              onChange={(event) =>
                onChange({ ...value, [language]: event.target.value })
              }
            />
          )}
        </label>
      ))}
    </fieldset>
  );
}
const splitSlugs = (value: string) =>
  value
    .split(/[,،\s]+/)
    .map((item) => item.trim())
    .filter(Boolean);
export function AdminEditorial({ locale }: { locale: Locale }) {
  const [entries, setEntries] = useState<EditorialEntry[]>([]);
  const [editing, setEditing] = useState<EditorialEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const t = (en: string, ar: string) => text(locale, en, ar);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/admin/editorial", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok || !Array.isArray(data.entries)) throw Error("load");
        setEntries(data.entries);
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setError(
            text(
              locale,
              "Unable to load the saved articles. Refresh after checking your session.",
              "تعذّر تحميل المقالات. حدّث الصفحة بعد التحقق من جلستك.",
            ),
          );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [locale]);
  function update(patch: Partial<EditorialEntry>) {
    setEditing((current) => (current ? { ...current, ...patch } : null));
    setMessage("");
  }
  function section(index: number, patch: Partial<GuideSection>) {
    if (editing)
      update({
        sections: editing.sections.map((item, position) =>
          position === index ? { ...item, ...patch } : item,
        ),
      });
  }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing || busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    setMessage("");
    const { publishedAt: _, updatedAt, ...document } = editing;
    try {
      const response = await fetch("/api/admin/editorial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...document,
          relatedProducts: splitSlugs(
            String(form.get("relatedProducts") ?? ""),
          ),
          relatedGuides: splitSlugs(String(form.get("relatedGuides") ?? "")),
          expectedUpdatedAt: updatedAt,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw Error(
          data.code === "STALE_RECORD"
            ? t(
                "This article changed in another session. Keep a copy of your edits, refresh, then edit the latest version.",
                "تغيّر المقال في جلسة أخرى. احتفظ بنسخة من تعديلاتك، ثم حدّث الصفحة وعدّل النسخة الأحدث.",
              )
            : data.code === "UNAUTHORIZED"
              ? t(
                  "Your session ended. Sign in again before saving.",
                  "انتهت جلستك. سجّل الدخول مجدداً قبل الحفظ.",
                )
              : t(
                  "Check both languages, the image address and all links. Each section needs text, a list or a table; published summaries need at least 40 characters in each language.",
                  "راجع اللغتين وعنوان الصورة والروابط. يحتاج كل قسم إلى نص أو قائمة أو جدول، ويجب ألا يقل الملخص المنشور عن ٤٠ حرفاً في كل لغة.",
                ),
        );
      }
      setEditing(data.entry);
      setEntries((current) => [
        data.entry,
        ...current.filter((item) => item.slug !== data.entry.slug),
      ]);
      setMessage(
        t(
          "Saved. Published content is available on the site; drafts stay private.",
          "تم الحفظ. يظهر المحتوى المنشور على الموقع وتبقى المسودات خاصة.",
        ),
      );
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : t(
              "Could not save. Your text is still here.",
              "تعذّر الحفظ. النص ما زال هنا.",
            ),
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="admin-panel editorial-editor">
      <div className="admin-panel-heading">
        <h2>{t("Guides & Ramadan pages", "الأدلة وصفحات رمضان")}</h2>
        <button
          type="button"
          className="button dark"
          disabled={busy}
          onClick={() => {
            setEditing(fresh());
            setError("");
            setMessage("");
          }}
        >
          {t("New guide", "دليل جديد")}
        </button>
      </div>
      <p>
        {t(
          "Write both languages, add useful sources and choose whether the article is a draft or ready to publish. Commercial landing pages enter search only when real products and store policies are ready.",
          "اكتب باللغتين وأضف مصادر مفيدة، ثم اختر حفظ المقال مسودة أو نشره. لا تدخل صفحات البيع محركات البحث إلا عند جاهزية المنتجات الفعلية وسياسات المتجر.",
        )}
      </p>
      {error && (
        <p role="alert" className="admin-error">
          {error}
        </p>
      )}
      {message && <p role="status">{message}</p>}
      {loading && <p role="status">{t("Loading…", "جارٍ التحميل…")}</p>}
      {!editing && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{t("Title", "العنوان")}</th>
                <th>{t("Status", "الحالة")}</th>
                <th>{t("Edit", "تحرير")}</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((item) => (
                <tr key={item.slug}>
                  <td>
                    {item.title[locale]}
                    <small className="editorial-slug">{item.slug}</small>
                  </td>
                  <td>
                    {item.status === "published"
                      ? t("Published", "منشور")
                      : t("Draft", "مسودة")}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => {
                        setEditing(structuredClone(item));
                        setError("");
                        setMessage("");
                      }}
                    >
                      {t("Edit", "تحرير")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {editing && (
        <form onSubmit={save} className="admin-form">
          <fieldset disabled={busy} className="editorial-form-fields">
            <div className="admin-form-grid">
              <label>
                {t("URL name", "اسم الرابط")}
                <input
                  required
                  pattern="[a-z0-9]+(-[a-z0-9]+)*"
                  maxLength={160}
                  value={editing.slug}
                  readOnly={!!editing.updatedAt}
                  onChange={(event) => update({ slug: event.target.value })}
                />
              </label>
              <label>
                {t("Page type", "نوع الصفحة")}
                <select
                  value={editing.kind}
                  disabled={!!editing.updatedAt}
                  onChange={(event) =>
                    update(
                      event.target.value === "landing"
                        ? {
                            kind: "landing",
                            path: "/ramadan-gifts",
                            productQuery: "category:gifts",
                          }
                        : {
                            kind: "guide",
                            path: undefined,
                            productQuery: undefined,
                          },
                    )
                  }
                >
                  <option value="guide">
                    {t("Journal guide", "دليل بالمجلة")}
                  </option>
                  <option value="landing">
                    {t("Ramadan collection", "مجموعة رمضان")}
                  </option>
                </select>
              </label>
              <label>
                {t("Category", "القسم")}
                <select
                  value={editing.category}
                  onChange={(event) =>
                    update({
                      category: event.target
                        .value as EditorialEntry["category"],
                    })
                  }
                >
                  {categories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name[locale]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Reading minutes", "دقائق القراءة")}
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={editing.readingMinutes}
                  onChange={(event) =>
                    update({ readingMinutes: Number(event.target.value) })
                  }
                />
              </label>
            </div>
            {editing.kind === "landing" && (
              <div className="admin-form-grid">
                <label>
                  {t("Collection path", "مسار المجموعة")}
                  <input
                    value={editing.path ?? ""}
                    readOnly={!!editing.publishedAt}
                    onChange={(event) => update({ path: event.target.value })}
                    placeholder="/ramadan-gifts/for-her"
                  />
                </label>
                <label>
                  {t("Product selection", "اختيار المنتجات")}
                  <input
                    value={editing.productQuery ?? ""}
                    onChange={(event) =>
                      update({ productQuery: event.target.value })
                    }
                    placeholder="category:gifts"
                  />
                  <small>
                    {t(
                      "Examples: category:gifts · brand:al-rida · price:<=500. Only publish a collection that has appropriate real products.",
                      "أمثلة: category:gifts أو brand:al-rida أو price:<=500. انشر المجموعة فقط عندما تتوافر منتجات فعلية ملائمة.",
                    )}
                  </small>
                </label>
              </div>
            )}
            <BilingualField
              label={t("Title", "العنوان")}
              value={editing.title}
              onChange={(title) => update({ title })}
            />
            <BilingualField
              label={t("Introduction / search summary", "المقدمة / ملخص البحث")}
              value={editing.excerpt}
              multiline
              onChange={(excerpt) => update({ excerpt })}
            />
            <label>
              {t("Cover image address", "عنوان صورة الغلاف")}
              <input
                required
                value={editing.image}
                onChange={(event) => update({ image: event.target.value })}
              />
              <small>
                {t(
                  "Use an existing /images/ picture or an uploaded Vercel Blob image.",
                  "استخدم صورة من /images/ أو صورة مرفوعة على Vercel Blob.",
                )}
              </small>
            </label>
            {editing.sections.map((item, index) => (
              <section className="editorial-section-editor" key={index}>
                <div className="admin-panel-heading">
                  <h3>
                    {t("Section", "القسم")} {index + 1}
                  </h3>
                  <button
                    type="button"
                    disabled={editing.sections.length === 1}
                    onClick={() =>
                      update({
                        sections: editing.sections.filter(
                          (_, position) => position !== index,
                        ),
                      })
                    }
                  >
                    {t("Remove section", "حذف القسم")}
                  </button>
                </div>
                <BilingualField
                  label={t("Heading", "العنوان الفرعي")}
                  value={item.heading}
                  onChange={(heading) => section(index, { heading })}
                />
                {item.paragraphs.map((paragraph, paragraphIndex) => (
                  <div key={paragraphIndex}>
                    <BilingualField
                      label={`${t("Paragraph", "الفقرة")} ${paragraphIndex + 1}`}
                      value={paragraph}
                      multiline
                      onChange={(value) =>
                        section(index, {
                          paragraphs: item.paragraphs.map((entry, position) =>
                            position === paragraphIndex ? value : entry,
                          ),
                        })
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        section(index, {
                          paragraphs: item.paragraphs.filter(
                            (_, position) => position !== paragraphIndex,
                          ),
                        })
                      }
                    >
                      {t("Remove paragraph", "حذف الفقرة")}
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    section(index, {
                      paragraphs: [...item.paragraphs, blank()],
                    })
                  }
                >
                  {t("Add paragraph", "إضافة فقرة")}
                </button>
                {item.bullets?.map((bullet, bulletIndex) => (
                  <div key={bulletIndex}>
                    <BilingualField
                      label={`${t("List item", "عنصر القائمة")} ${bulletIndex + 1}`}
                      value={bullet}
                      onChange={(value) =>
                        section(index, {
                          bullets: item.bullets!.map((entry, position) =>
                            position === bulletIndex ? value : entry,
                          ),
                        })
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        section(index, {
                          bullets: item.bullets!.filter(
                            (_, position) => position !== bulletIndex,
                          ),
                        })
                      }
                    >
                      {t("Remove item", "حذف العنصر")}
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    section(index, {
                      bullets: [...(item.bullets ?? []), blank()],
                    })
                  }
                >
                  {t("Add list item", "إضافة عنصر قائمة")}
                </button>
                {item.table && (
                  <div className="editorial-table-editor">
                    <h4>{t("Comparison table", "جدول المقارنة")}</h4>
                    {item.table.columns.map((column, columnIndex) => (
                      <BilingualField
                        key={columnIndex}
                        label={`${t("Column heading", "عنوان العمود")} ${columnIndex + 1}`}
                        value={column}
                        onChange={(value) =>
                          section(index, {
                            table: {
                              ...item.table!,
                              columns: item.table!.columns.map(
                                (entry, position) =>
                                  position === columnIndex ? value : entry,
                              ),
                            },
                          })
                        }
                      />
                    ))}
                    {item.table.rows.map((row, rowIndex) => (
                      <fieldset key={rowIndex}>
                        <legend>
                          {t("Row", "الصف")} {rowIndex + 1}
                        </legend>
                        {row.map((cell, cellIndex) => (
                          <BilingualField
                            key={cellIndex}
                            label={item.table!.columns[cellIndex][locale]}
                            value={cell}
                            onChange={(value) =>
                              section(index, {
                                table: {
                                  ...item.table!,
                                  rows: item.table!.rows.map(
                                    (entry, position) =>
                                      position === rowIndex
                                        ? entry.map((content, column) =>
                                            column === cellIndex
                                              ? value
                                              : content,
                                          )
                                        : entry,
                                  ),
                                },
                              })
                            }
                          />
                        ))}
                        <button
                          type="button"
                          disabled={item.table!.rows.length === 1}
                          onClick={() =>
                            section(index, {
                              table: {
                                ...item.table!,
                                rows: item.table!.rows.filter(
                                  (_, position) => position !== rowIndex,
                                ),
                              },
                            })
                          }
                        >
                          {t("Remove row", "حذف الصف")}
                        </button>
                      </fieldset>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        section(index, {
                          table: {
                            ...item.table!,
                            rows: [
                              ...item.table!.rows,
                              item.table!.columns.map(() => blank()),
                            ],
                          },
                        })
                      }
                    >
                      {t("Add row", "إضافة صف")}
                    </button>
                    <button
                      type="button"
                      onClick={() => section(index, { table: undefined })}
                    >
                      {t("Remove table", "حذف الجدول")}
                    </button>
                  </div>
                )}
                {!item.table && (
                  <button
                    type="button"
                    onClick={() =>
                      section(index, {
                        table: {
                          columns: [blank(), blank()],
                          rows: [[blank(), blank()]],
                        },
                      })
                    }
                  >
                    {t("Add comparison table", "إضافة جدول مقارنة")}
                  </button>
                )}
              </section>
            ))}
            <button
              type="button"
              className="button"
              onClick={() =>
                update({
                  sections: [
                    ...editing.sections,
                    { heading: blank(), paragraphs: [blank()] },
                  ],
                })
              }
            >
              {t("Add section", "إضافة قسم")}
            </button>
            <h3>{t("Sources & useful links", "المصادر والروابط المفيدة")}</h3>
            {editing.sources.map((source, index) => (
              <section className="editorial-section-editor" key={index}>
                <BilingualField
                  label={t("Source name", "اسم المصدر")}
                  value={source.title}
                  onChange={(value) =>
                    update({
                      sources: editing.sources.map((entry, position) =>
                        position === index ? { ...entry, title: value } : entry,
                      ),
                    })
                  }
                />
                <label>
                  URL
                  <input
                    type="url"
                    value={source.url}
                    onChange={(event) =>
                      update({
                        sources: editing.sources.map((entry, position) =>
                          position === index
                            ? { ...entry, url: event.target.value }
                            : entry,
                        ),
                      })
                    }
                  />
                </label>
                <BilingualField
                  label={t(
                    "What the source supports",
                    "المعلومات التي يدعمها المصدر",
                  )}
                  value={source.supports}
                  onChange={(value) =>
                    update({
                      sources: editing.sources.map((entry, position) =>
                        position === index
                          ? { ...entry, supports: value }
                          : entry,
                      ),
                    })
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    update({
                      sources: editing.sources.filter(
                        (_, position) => position !== index,
                      ),
                    })
                  }
                >
                  {t("Remove source", "حذف المصدر")}
                </button>
              </section>
            ))}
            <button
              type="button"
              onClick={() =>
                update({
                  sources: [
                    ...editing.sources,
                    { title: blank(), url: "https://", supports: blank() },
                  ],
                })
              }
            >
              {t("Add source", "إضافة مصدر")}
            </button>
            {editing.relatedLinks.map((link, index) => (
              <section className="editorial-section-editor" key={index}>
                <BilingualField
                  label={t("Link label", "نص الرابط")}
                  value={link.label}
                  onChange={(value) =>
                    update({
                      relatedLinks: editing.relatedLinks.map(
                        (entry, position) =>
                          position === index
                            ? { ...entry, label: value }
                            : entry,
                      ),
                    })
                  }
                />
                <label>
                  {t("Site path", "المسار داخل الموقع")}
                  <input
                    value={link.href}
                    onChange={(event) =>
                      update({
                        relatedLinks: editing.relatedLinks.map(
                          (entry, position) =>
                            position === index
                              ? { ...entry, href: event.target.value }
                              : entry,
                        ),
                      })
                    }
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    update({
                      relatedLinks: editing.relatedLinks.filter(
                        (_, position) => position !== index,
                      ),
                    })
                  }
                >
                  {t("Remove link", "حذف الرابط")}
                </button>
              </section>
            ))}
            <button
              type="button"
              onClick={() =>
                update({
                  relatedLinks: [
                    ...editing.relatedLinks,
                    { href: "/ramadan-gifts", label: blank() },
                  ],
                })
              }
            >
              {t("Add site link", "إضافة رابط داخلي")}
            </button>
            <label>
              {t(
                "Related product URL names (comma separated)",
                "أسماء روابط المنتجات ذات الصلة (تفصل بفاصلة)",
              )}
              <input
                defaultValue={editing.relatedProducts.join(", ")}
                name="relatedProducts"
                key={`${editing.slug}-products`}
                onBlur={(event) =>
                  update({ relatedProducts: splitSlugs(event.target.value) })
                }
              />
            </label>
            <label>
              {t(
                "Related guide URL names (comma separated)",
                "أسماء روابط الأدلة ذات الصلة (تفصل بفاصلة)",
              )}
              <input
                defaultValue={editing.relatedGuides.join(", ")}
                name="relatedGuides"
                key={`${editing.slug}-guides`}
                onBlur={(event) =>
                  update({ relatedGuides: splitSlugs(event.target.value) })
                }
              />
            </label>
            <details>
              <summary>
                {t(
                  "Search title and description overrides",
                  "تخصيص عنوان ووصف نتائج البحث",
                )}
              </summary>
              <p>
                {t(
                  "The visible title and introduction are used unless you enable an override.",
                  "يُستخدم العنوان والمقدمة الظاهران ما لم تُفعّل التخصيص.",
                )}
              </p>
              {!editing.seoTitle ? (
                <button
                  type="button"
                  onClick={() =>
                    update({
                      seoTitle: { ...editing.title },
                      seoDescription: { ...editing.excerpt },
                    })
                  }
                >
                  {t("Customize search text", "تخصيص نص البحث")}
                </button>
              ) : (
                <>
                  <BilingualField
                    label={t("Search title", "عنوان البحث")}
                    value={editing.seoTitle}
                    onChange={(seoTitle) => update({ seoTitle })}
                  />
                  <BilingualField
                    label={t("Search description", "وصف البحث")}
                    value={editing.seoDescription ?? editing.excerpt}
                    multiline
                    onChange={(seoDescription) => update({ seoDescription })}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      update({ seoTitle: undefined, seoDescription: undefined })
                    }
                  >
                    {t("Use page text", "استخدام نص الصفحة")}
                  </button>
                </>
              )}
            </details>
            <label>
              {t("Publication", "النشر")}
              <select
                value={editing.status}
                onChange={(event) =>
                  update({
                    status: event.target.value as EditorialEntry["status"],
                  })
                }
              >
                <option value="draft">
                  {t("Draft — private", "مسودة — خاصة")}
                </option>
                <option value="published">
                  {t(
                    "Published — visible on the website",
                    "منشور — ظاهر على الموقع",
                  )}
                </option>
              </select>
            </label>
            <div className="admin-actions">
              <button type="submit" className="button dark">
                {busy
                  ? t("Saving…", "جارٍ الحفظ…")
                  : t("Save content", "حفظ المحتوى")}
              </button>
              <button
                type="button"
                className="button"
                onClick={() => setEditing(null)}
              >
                {t("Back to all content", "العودة لكل المحتوى")}
              </button>
              {editing.status === "published" && editing.updatedAt && (
                <Link
                  className="text-link"
                  target="_blank"
                  href={`/${locale}${editing.kind === "guide" ? `/journal/${editing.slug}` : editing.path}`}
                >
                  {t("View published page", "عرض الصفحة المنشورة")}
                </Link>
              )}
            </div>
          </fieldset>
        </form>
      )}
    </section>
  );
}
