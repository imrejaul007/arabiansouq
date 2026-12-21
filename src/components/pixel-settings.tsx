"use client";
import { useState } from "react";
export function PixelSettings({
  values,
  ar,
}: {
  values: { meta: string; ga: string; gtm: string };
  ar: boolean;
}) {
  const [status, set] = useState("");
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const body = Object.fromEntries(new FormData(e.currentTarget));
        set("…");
        try {
          const r = await fetch("/api/admin/pixels", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });
          if (!r.ok) throw Error();
          set(
            ar
              ? "تم الحفظ. افتح صفحة جديدة للاختبار."
              : "Saved. Open a fresh storefront page to test.",
          );
        } catch {
          set(
            ar
              ? "تعذّر الحفظ. راجع المعرّفات وتسجيل الدخول."
              : "Save failed. Check the IDs and your login.",
          );
        }
      }}
    >
      <p>
        {ar
          ? "اترك الحقل فارغاً للتعطيل. استخدم معرّفات عامة فقط وحاوية موثوقة."
          : "Leave blank to disable. Use public IDs only and a trusted container."}
      </p>
      {(["meta", "ga", "gtm"] as const).map((k, i) => (
        <label key={k}>
          {["Meta Pixel", "Google Analytics 4", "Google Tag Manager"][i]}{" "}
          <input
            name={k}
            dir="ltr"
            defaultValue={values[k]}
            placeholder={["123456789", "G-…", "GTM-…"][i]}
          />
        </label>
      ))}
      <button disabled={status === "…"}>
        {ar ? "حفظ" : "Save destinations"}
      </button>
      <span role="status">{status}</span>
    </form>
  );
}
