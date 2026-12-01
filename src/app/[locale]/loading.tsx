"use client";

import { useParams } from "next/navigation";
import { text } from "@/lib/site";

export default function Loading() {
  const params = useParams();
  const locale = params?.locale === "en" ? "en" : "ar";
  return (
    <section
      className="container page-section"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="empty-state">
        <p className="eyebrow">ARABIAN SOUQ</p>
        <p>
          {text(
            locale,
            "Preparing your next discovery…",
            "نُعدّ لك اكتشافك التالي…",
          )}
        </p>
      </div>
    </section>
  );
}
