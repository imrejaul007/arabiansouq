import { GiftAllowance } from "@/components/gift-allowance";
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
import { getGiftGuide, giftGuidePath } from "@/lib/gift-guides";
import {
  GiftChoices,
  GiftSituations,
  GiftQuestions,
  GiftSources,
} from "./gift-guide-reading";
import { GiftEnquiry } from "./gift-enquiry";
import { ProductCard } from "./product-card";
type Entry = (typeof budgets)[number];
function title(locale: Locale, n: number) {
  return text(locale, "Gifts under AED " + n, "هدايا بأقل من " + n + " درهم");
}
export async function budgetMetadata(locale: Locale, entry: Entry) {
  const [n, en, ar] = entry;
  const guide = getGiftGuide("under-" + n + "-aed");
  return {
    ...pageMetadata(
      locale,
      guide?.title[locale] ?? title(locale, n),
      guide?.summary[locale] ?? text(locale, en, ar),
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
  received,
}: {
  locale: Locale;
  entry: Entry;
  received?: boolean;
}) {
  const [n, en, ar] = entry;
  const guide = getGiftGuide("under-" + n + "-aed");
  const products = await getBudgetPage(locale, n);
  const t = (e: string, a: string) => text(locale, e, a);
  return (
    <article className="container page-section">
      <nav className="breadcrumbs" aria-label={t("Breadcrumb", "مسار التصفّح")}>
        <Link href={`/${locale}/gifts`}>
          {t("Gift ideas", "أفكار الهدايا")}
        </Link>
        <span aria-current="page">{title(locale, n)}</span>
      </nav>
      <h1>{guide?.title[locale] ?? title(locale, n)}</h1>
      {guide && <p>{guide.intro[locale]}</p>}
      <p>
        {t(
          "The limit applies to an available product option. Other sizes, wrapping and delivery may cost more.",
          "الحد يخص خياراً متوفراً من المنتج. قد تختلف تكلفة المقاسات الأخرى والتغليف والتوصيل.",
        )}
      </p>
      <GiftAllowance locale={locale} limit={n} />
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
              <ProductCard
                key={p.id}
                locale={locale}
                product={p}
                selectedVariantId={p.variants.find((v) => v.available)?.id}
              />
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
      {guide ? (
        <>
          <GiftChoices locale={locale} guide={guide} />
          <GiftSituations locale={locale} guide={guide} />
          <GiftQuestions locale={locale} guide={guide} />
          <GiftSources locale={locale} guide={guide} />
          <GiftEnquiry locale={locale} guide={guide} received={received} />
          <nav
            className="choices"
            aria-label={t("Related gift guides", "أدلة هدايا ذات صلة")}
          >
            {guide.related
              .map(getGiftGuide)
              .filter((g) => !!g)
              .map((g) => (
                <Link key={g.slug} href={`/${locale}${giftGuidePath(g.slug)}`}>
                  {g.label[locale]}
                </Link>
              ))}
          </nav>
        </>
      ) : (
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
      )}
    </article>
  );
}
