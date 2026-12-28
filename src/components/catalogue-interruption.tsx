/** Only for the public read path. Never substitute sample products for unavailable stock. */
export function CatalogueInterruption({ locale }: { locale: "en" | "ar" }) {
  const ar = locale === "ar";
  return (
    <main className="container page-section" lang={locale} dir={ar ? "rtl" : "ltr"}>
      <h1>{ar ? "الكتالوج غير متاح مؤقتاً" : "Catalogue temporarily unavailable"}</h1>
      <p role="status">
        {ar
          ? "يتعذر عرض الأسعار والمخزون حالياً. يرجى المحاولة لاحقاً قبل إتمام أي طلب."
          : "We can’t show current prices or stock. Please try again later before placing an order."}
      </p>
      <p><a href={`/${locale}/shop`}>{ar ? "إعادة المحاولة" : "Reload the shop"}</a></p>
      <a href={`/${locale}/answers`}>{ar ? "دليل الشراء" : "Buying questions"}</a>
    </main>
  );
}

export function catalogueUnavailable(error: unknown): null {
  if (error && typeof error === "object" && "digest" in error) throw error;
  console.error("Public catalogue read failed. Ordering controls are hidden.");
  return null;
}
