"use client";

import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/lib/catalog";
import { photoSources } from "@/lib/product-photos";
import { text } from "@/lib/site";

type Props = {
  src: string;
  alt: string;
  locale: Locale;
  sizes: string;
  preload?: boolean;
};

export function ProductPhoto(props: Props) {
  return <PhotoAttempt key={props.src} {...props} />;
}
function PhotoAttempt({ src, alt, locale, sizes, preload = false }: Props) {
  const [attempt, setAttempt] = useState(0);
  const sources = photoSources(src);
  // If the optimizer is down, allow the same approved original to load directly.
  const current =
    sources[attempt] ??
    (attempt === sources.length ? sources.at(-1) : undefined);
  if (!current)
    return (
      <span className="photo-missing" role="img" aria-label={alt || undefined}>
        {text(locale, "Image unavailable", "الصورة غير متوفرة")}
      </span>
    );
  return (
    <Image
      key={attempt}
      src={current}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload && attempt === 0}
      style={{ objectFit: "contain" }}
      unoptimized={attempt === sources.length}
      onError={() => setAttempt(attempt + 1)}
    />
  );
}
