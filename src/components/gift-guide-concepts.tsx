import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/catalog";
import type { GiftGuide } from "@/lib/content/gift-guide-types";
import { getGiftGuideConcepts } from "@/lib/gift-guide-concepts";
import { text } from "@/lib/site";
import styles from "./gift-guide-concepts.module.css";

export async function GiftGuideConcepts({
  guide,
  locale,
}: {
  guide: GiftGuide;
  locale: Locale;
}) {
  const previews = await getGiftGuideConcepts(guide, locale);
  if (!previews.length) return null;

  return (
    <section className={styles.section} aria-labelledby="illustrated-box-ideas">
      <h2 id="illustrated-box-ideas">
        {text(
          locale,
          "Gift-box ideas from our Ramadan collection",
          "أفكار لصناديق الهدايا من تصاميم رمضان",
        )}
      </h2>
      <p className={styles.intro}>
        {text(
          locale,
          "Photos show individual pieces or example styles. Illustrations show proposed combinations. Ask for a photo of the assembled box before ordering.",
          "تُظهر الصور قطعاً أو تصاميم مشابهة والرسومات تنسيقات مقترحة. اطلب صورة الصندوق بعد التجهيز قبل الطلب.",
        )}
      </p>
      <div className={styles.grid}>
        {previews.map((preview) => (
          <article key={preview.href} className={styles.card}>
            <div className={styles.image}>
              <Image
                src={preview.image}
                alt=""
                fill
                sizes="(max-width: 740px) 30vw, 165px"
              />
            </div>
            <div>
              <h3>
                <Link href={preview.href} prefetch={false}>
                  {preview.name}
                </Link>
              </h3>
              <p>{preview.reason}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
