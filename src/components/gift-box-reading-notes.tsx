import Link from "next/link";
import type { Locale } from "@/lib/catalog";
import type { GiftBoxReading } from "@/lib/content/gift-box-reading";
import { getGiftGuide, giftGuidePath } from "@/lib/gift-guides";
import { text } from "@/lib/site";

export function GiftBoxReadingNotes({
  notes,
  locale,
}: {
  notes: GiftBoxReading;
  locale: Locale;
}) {
  const guides = notes.guideSlugs.map(getGiftGuide).filter((guide) => !!guide);
  return (
    <section
      id="gift-box-reading-notes"
      className="prose-card"
      aria-labelledby="gift-box-reading-title"
    >
      <h2 id="gift-box-reading-title">
        {text(
          locale,
          "Choosing this gift-box idea",
          "هل تناسبك فكرة صندوق الهدية؟",
        )}
      </h2>
      <h3>
        {text(
          locale,
          "Who would enjoy this combination?",
          "لمن يناسب هذا التنسيق؟",
        )}
      </h3>
      <p>{notes.forWhom[locale]}</p>
      <h3>
        {text(
          locale,
          "What to confirm before choosing",
          "تفاصيل تستحق التأكّد منها عند الاختيار",
        )}
      </h3>
      <p>{notes.beforeChoosing[locale]}</p>
      {guides.length > 0 && (
        <nav
          aria-label={text(
            locale,
            "Related gift guides",
            "أدلة الهدايا ذات الصلة",
          )}
        >
          <ul>
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  className="text-link"
                  href={`/${locale}${giftGuidePath(guide.slug)}`}
                >
                  {guide.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  );
}
