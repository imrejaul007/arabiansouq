"use client";

import { useRef, useState } from "react";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import type { Locale } from "@/lib/catalog";
import { text } from "@/lib/site";
import { ProductPhoto } from "./product-photo";
import styles from "./product-detail.module.css";

export function ProductGallery({
  images,
  alt,
  locale,
  captions,
}: {
  images: string[];
  alt: string;
  locale: Locale;
  captions?: string[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const caption = captions?.[index];
  const src = images[index] || images[0] || "";
  const t = (en: string, ar: string) => text(locale, en, ar);

  const label = t("Enlarge image", "تكبير الصورة");
  return (
    <div className="pdp-gallery">
      <div className="pdp-main-image">
        <button
          type="button"
          className={styles.expand}
          aria-haspopup="dialog"
          aria-label={label + " — " + alt}
          onClick={() => dialog.current?.showModal()}
        >
          <ProductPhoto
            src={src}
            alt={caption ? caption + " · " + alt : alt}
            locale={locale}
            sizes="(max-width:800px) 100vw,52vw"
            preload
          />
          <span className={styles.lens}>
            <ZoomIn size={20} />
          </span>
        </button>
        {caption && <span className="image-caption">{caption}</span>}
      </div>
      {images.length > 1 && (
        <div className="pdp-thumbnails">
          {images.map((image, i) => (
            <button
              key={image}
              type="button"
              className={i === index ? "selected" : ""}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              aria-label={t("View image " + (i + 1), "عرض الصورة " + (i + 1))}
            >
              <ProductPhoto src={image} alt="" locale={locale} sizes="80px" />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label={alt}
        onClose={() => setZoom(false)}
      >
        <div className={styles.controls}>
          <span>
            {caption ? caption + " · " : ""}
            {alt}
          </span>
          <button
            type="button"
            aria-label={zoom ? t("Zoom out", "تصغير الصورة") : label}
            aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button
            type="button"
            aria-label={t("Close", "إغلاق")}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div
          className={styles.viewport}
          tabIndex={0}
          role="region"
          aria-label={alt}
        >
          <div className={zoom ? styles.enlarged : styles.full}>
            <ProductPhoto
              src={src}
              alt={caption ? caption + " · " + alt : alt}
              locale={locale}
              sizes="1200px"
            />
          </div>
        </div>
      </dialog>
    </div>
  );
}
