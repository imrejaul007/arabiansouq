"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Compass } from "lucide-react";
import { text } from "@/lib/site";

export default function NotFound() {
  const params = useParams();
  const locale = params?.locale === "en" ? "en" : "ar";
  return (
    <section className="container page-section">
      <div className="empty-state">
        <Compass size={44} strokeWidth={1.2} aria-hidden="true" />
        <p className="eyebrow">
          404 · {text(locale, "A DIFFERENT DIRECTION", "وجهة أخرى")}
        </p>
        <h1>{text(locale, "Something worth finding.", "ما يستحقّ أن تجده.")}</h1>
        <p>
          {text(
            locale,
            "We couldn't find the page you were looking for. A new discovery may be waiting in our collection.",
            "لم نعثر على الصفحة التي تبحث عنها. قد ينتظرك اكتشاف جديد في مجموعتنا.",
          )}
        </p>
        <Link className="button dark" href={`/${locale}/shop`}>
          {text(locale, "Explore the collection", "استكشف المجموعة")}
        </Link>
        <p style={{ marginTop: 24 }}>
          <Link className="text-link" href={`/${locale}`}>
            {text(locale, "Return home", "العودة إلى الرئيسية")}
          </Link>
        </p>
      </div>
    </section>
  );
}
