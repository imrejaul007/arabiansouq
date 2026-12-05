import type { Locale } from "@/lib/catalog";
import type { GiftGuide } from "@/lib/content/gift-guide-types";
import { text } from "@/lib/site";
import styles from "@/app/[locale]/gifts/gift-guides.module.css";

type Props = { guide: GiftGuide; locale: Locale };

export function GiftChoices({ guide, locale }: Props) {
  return (
    <section className={styles.block} id="ideas">
      <h2>{text(locale, "What to choose", "كيف تختار الهدية؟")}</h2>
      <div className={styles.choices}>
        {guide.choices.map((choice) => (
          <div className={styles.choice} key={choice.title.en}>
            <h3>{choice.title[locale]}</h3>
            <p>{choice.body[locale]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GiftSituations({ guide, locale }: Props) {
  return (
    <section className={styles.block} aria-labelledby="gift-situations">
      <h2 id="gift-situations">
        {text(locale, "Choosing for your situation", "كيف تختار ما يناسبك؟")}
      </h2>
      <div className={styles.scenarios}>
        {guide.scenarios.map((scenario) => (
          <div key={scenario.title.en}>
            <h3>{scenario.title[locale]}</h3>
            <p>{scenario.body[locale]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GiftQuestions({ guide, locale }: Props) {
  return (
    <section className={styles.block}>
      <h2>
        {text(locale, "Questions about this gift", "أسئلة عند اختيار الهدية")}
      </h2>
      <div className={styles.questions}>
        {guide.questions.map((question) => (
          <div key={question.q.en}>
            <h3>{question.q[locale]}</h3>
            <p>{question.a[locale]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GiftSources({ guide, locale }: Props) {
  if (!guide.sources?.length) return null;
  return (
    <section className={styles.block} aria-labelledby="occasion-sources">
      <h2 id="occasion-sources">
        {text(locale, "Sources for this guide", "مصادر هذا الدليل")}
      </h2>
      <div className={styles.links}>
        {guide.sources.map((source) => (
          <a
            href={source.url[locale] ?? source.url.en}
            hrefLang={locale === "ar" && source.url.ar ? "ar" : "en"}
            key={source.url.en}
          >
            {source.label[locale]}
          </a>
        ))}
      </div>
    </section>
  );
}
