import Link from "next/link";
import type { Locale } from "@/lib/catalog";
import {
  budgetPath,
  budgets,
  canListBudget,
  getBudgetPage,
} from "@/lib/budget-pages";
import { ceilings } from "@/lib/shopping";
import { text, pageMetadata, launchReady } from "@/lib/site";
import { ProductCard } from "./product-card";
type Entry = (typeof budgets)[number];
function title(locale: Locale, n: number) {
  return text(locale, "Gifts under AED " + n, "هدايا بأقل من " + n + " درهم");
}
export async function budgetMetadata(locale: Locale, entry: Entry) {
  const [n, en, ar] = entry;
  return {
    ...pageMetadata(
      locale,
      title(locale, n),
      text(locale, en, ar),
      budgetPath(n),
    ),
    robots: {
      index: launchReady() && canListBudget(await getBudgetPage(locale, n)),
      follow: launchReady(),
    },
  };
}
export async function BudgetPage({
  locale,
  entry,
}: {
  locale: Locale;
  entry: Entry;
}) {
  const [n, en, ar] = entry;
  const products = await getBudgetPage(locale, n);
  const t = (e: string, a: string) => text(locale, e, a);
  return (
    <article className="container page-section">
      <h1>{title(locale, n)}</h1>
      <p>
        {t(
          "The limit applies to an available product option. Other sizes, wrapping and delivery may cost more.",
          "الحد يخص خياراً متوفراً من المنتج. قد تختلف تكلفة المقاسات الأخرى والتغليف والتوصيل.",
        )}
      </p>
      <div className="choices">
        {ceilings
          .filter((x) => x !== n)
          .map((x) => (
            <Link key={x} href={`/${locale}${budgetPath(x)}`}>
              {title(locale, x)}
            </Link>
          ))}
      </div>
      {products.length ? (
        <>
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} locale={locale} product={p} />
            ))}
          </div>
          <Link className="text-link" href={`/${locale}/shop?budget=under${n}`}>
            {t("Browse this price range", "تصفّح هذه الفئة السعرية")}
          </Link>
        </>
      ) : (
        <p>
          {t(
            "No confirmed offers in this range right now. Send your budget and occasion to ask about options.",
            "لا توجد عروض مؤكدة ضمن هذه الميزانية حالياً. أرسل الميزانية والمناسبة للاستفسار عن الخيارات.",
          )}
        </p>
      )}
      <section className="prose-card">
        <h2>{t("Choosing within budget", "اختيار هدية ضمن الميزانية")}</h2>
        <p>{t(en, ar)}</p>
        <Link
          className="button dark"
          href={`/${locale}/contact?topic=gift-advice&limit=${n}#gift-enquiry`}
        >
          {t("Ask for suggestions", "اطلب اقتراحات")}
        </Link>
      </section>
    </article>
  );
}
