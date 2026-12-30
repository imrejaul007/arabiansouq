/** Only for the public read path. Never substitute sample products for unavailable stock. */
export function CatalogueInterruption({ locale }: { locale: "en" | "ar" }) {
  const ar = locale === "ar";
  return (
    <section
      className="container page-section"
      lang={locale}
      dir={ar ? "rtl" : "ltr"}
    >
      <h1>
        {ar ? "الكتالوج غير متاح مؤقتاً" : "Catalogue temporarily unavailable"}
      </h1>
      <p role="status">
        {ar
          ? "يتعذر عرض الأسعار والمخزون حالياً. يرجى المحاولة لاحقاً قبل إتمام أي طلب."
          : "We can’t show current prices or stock. Please try again later before placing an order."}
      </p>

      <p>
        <a className="button dark" href={`/${locale}/shop`}>
          {ar ? "إعادة تحميل المتجر" : "Reload the shop"}
        </a>
      </p>
      <p>
        <a
          className="button outline"
          href={
            ar
              ? "https://arabiansouq-sourcing.work848984.chatgpt.site/shop-ar"
              : "https://arabiansouq-sourcing.work848984.chatgpt.site/shop"
          }
        >
          {ar ? "تصفّح واطلب عبر واتساب" : "Browse and order via WhatsApp"}
        </a>
      </p>
      <a href={`/${locale}/answers`}>
        {ar ? "دليل الشراء" : "Buying questions"}
      </a>
    </section>
  );
}

export function catalogueUnavailable(error: unknown): null {
  if (error && typeof error === "object" && "digest" in error) throw error;
  console.error("Public catalogue read failed. Ordering controls are hidden.");
  return null;
}

// A missing product is null. A failed lookup must never become a 404.
export function failedLookup(error: unknown): undefined {
  catalogueUnavailable(error);
  return undefined;
}
export const unavailableMetadata = { robots: { index: false, follow: false } };
