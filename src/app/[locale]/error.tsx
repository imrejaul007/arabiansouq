"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { text } from "@/lib/site";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams();
  const locale = params?.locale === "en" ? "en" : "ar";
  return (
    <section className="container page-section">
      <div className="empty-state">
        <RotateCcw size={42} strokeWidth={1.2} aria-hidden="true" />
        <p className="eyebrow">
          {text(locale, "A MOMENT TO BEGIN AGAIN", "لحظة لنحاول من جديد")}
        </p>
        <h1>{text(locale, "Let's try that again.", "لنحاول مرّة أخرى.")}</h1>
        <p>
          {text(
            locale,
            "We couldn't load this page just now. Please try again, or return to the homepage to keep exploring.",
            "تعذّر تحميل هذه الصفحة الآن. حاول مرّة أخرى، أو عد إلى الصفحة الرئيسية لمواصلة الاستكشاف.",
          )}
        </p>
        <button className="button dark" onClick={reset}>
          {text(locale, "Try again", "حاول مرّة أخرى")}
        </button>
        <p style={{ marginTop: 24 }}>
          <Link className="text-link" href={`/${locale}`}>
            {text(locale, "Return home", "العودة إلى الرئيسية")}
          </Link>
        </p>
      </div>
    </section>
  );
}
