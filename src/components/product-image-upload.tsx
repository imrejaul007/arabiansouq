"use client";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { isProductImageUrl } from "@/lib/media";

export default function ProductImageUpload({
  locale,
  onUploaded,
  label,
}: {
  locale: Locale;
  onUploaded: (url: string) => void;
  label?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const request = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const ar = locale === "ar";
  useEffect(() => () => request.current?.abort(), []);
  async function upload(file: File | undefined) {
    if (!file || busy) return;
    setMessage("");
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 3 * 1024 * 1024
    ) {
      setMessage(
        ar
          ? "اختر صورة JPG أو PNG أو WebP بحجم لا يتجاوز ٣ ميجابايت."
          : "Choose a JPG, PNG or WebP image up to 3 MB.",
      );
      return;
    }
    setBusy(true);
    const active = new AbortController();
    request.current = active;
    try {
      const form = new FormData();
      form.set("file", file);
      const response = await fetch("/api/admin/media", {
        method: "POST",
        body: form,
        signal: active.signal,
      });
      const result: unknown = await response.json();
      if (active.signal.aborted) return;
      if (
        !response.ok ||
        !result ||
        typeof result !== "object" ||
        !("url" in result) ||
        !isProductImageUrl(result.url)
      )
        throw new Error("Upload failed.");
      onUploaded(result.url);
      setMessage(
        ar
          ? "تم رفع الصورة. احفظ المنتج لتطبيقها."
          : "Image uploaded. Save the product to apply it.",
      );
    } catch {
      if (active.signal.aborted) return;
      setMessage(
        ar
          ? "تعذّر رفع الصورة. تحقق من تسجيل الدخول واتصال تخزين الصور."
          : "The image could not be uploaded. Check your sign-in and image storage connection.",
      );
    } finally {
      if (!active.signal.aborted) {
        setBusy(false);
        if (input.current) input.current.value = "";
      }
      if (request.current === active) request.current = null;
    }
  }
  return (
    <div className="admin-image-upload">
      <label>
        <span>
          {label ?? (ar ? "رفع صورة المنتج" : "Upload product image")}
        </span>
        <input
          ref={input}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={busy}
          onChange={(event) => void upload(event.target.files?.[0])}
        />
      </label>
      <small>
        {ar
          ? "JPG · PNG · WebP، حتى ٣ ميجابايت. الصور المرفوعة تكون عامة."
          : "JPG · PNG · WebP, up to 3 MB. Uploaded product images are public."}
      </small>
      <p role="status" aria-live="polite">
        {busy ? (ar ? "جارٍ رفع الصورة…" : "Uploading image…") : message}
      </p>
    </div>
  );
}
