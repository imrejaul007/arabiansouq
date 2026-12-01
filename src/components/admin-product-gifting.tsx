"use client";
import { useState } from "react";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { ProductInput, VariantInput } from "@/lib/admin/validation";
import {
  giftProductTypes,
  giftRecipients,
  giftProductTypeLabels,
  giftRecipientLabels,
  type GiftingAttributes,
} from "@/lib/gifting";
import type { VariantAttributes } from "@/lib/product-attributes";
import { text } from "@/lib/site";
import { isProductImageUrl } from "@/lib/media";
import ProductImageUpload from "./product-image-upload";

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(min(210px,100%),1fr))",
  gap: 16,
};

export function giftingFromForm(form: FormData): GiftingAttributes {
  const productType = String(
    form.get("gifting.productType") || "",
  ) as GiftingAttributes["productType"];
  return {
    occasions: (["ramadan", "eid"] as const).filter(
      (value) => form.get(`gifting.${value}`) === "on",
    ),
    recipients: giftRecipients.filter(
      (value) => form.get(`gifting.${value}`) === "on",
    ),
    ...(productType ? { productType } : {}),
    sizeRequired: form.get("gifting.sizeRequired") === "on",
    giftPackagingIncluded: form.get("gifting.giftPackagingIncluded") === "on",
  };
}
export function variantDetailsFromForm(form: FormData, index: number) {
  const prefix = `v${index}`;
  const attributes: VariantAttributes = {};
  const image = String(form.get(`${prefix}.image`) || "").trim();
  if (image) attributes.image = image;
  const size = String(form.get(`${prefix}.size`) || "").trim();
  if (size) attributes.size = size;
  for (const key of ["lengthCm", "volumeMl", "weightG"] as const) {
    const value = String(form.get(`${prefix}.${key}`) || "").trim();
    if (value) attributes[key] = Number(value);
  }
  for (const key of ["colour", "material", "finish"] as const) {
    const en = String(form.get(`${prefix}.${key}.en`) || "").trim();
    const ar = String(form.get(`${prefix}.${key}.ar`) || "").trim();
    if (en || ar) attributes[key] = { en, ar };
  }
  const components = String(form.get(`${prefix}.components`) || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [sku, rawQuantity, ...extra] = line
        .split(",")
        .map((value) => value.trim());
      if (extra.length || !sku || !/^\d+$/.test(rawQuantity || ""))
        throw new Error(
          "Use one component per line: SKU,quantity / أدخل مكوّناً في كل سطر: SKU,quantity",
        );
      return { sku, quantity: Number(rawQuantity) };
    });
  return {
    attributes,
    components,
    inventoryMode: String(
      form.get(`${prefix}.inventoryMode`) || "standalone",
    ) as VariantInput["inventoryMode"],
    soldIndividually: form.get(`${prefix}.soldIndividually`) === "on",
  };
}

export function ProductGiftingFields({
  product,
  locale,
}: {
  product: ProductInput;
  locale: Locale;
}) {
  const gifting = product.gifting;
  return (
    <details className="admin-panel">
      <summary>
        {text(
          locale,
          "Gift discovery and included packaging",
          "اكتشاف الهدايا والتغليف المشمول",
        )}
      </summary>
      <p className="bag-status">
        {text(
          locale,
          "Select only facts verified for this product. These fields determine Ramadan recommendations; they do not add packaging stock or services.",
          "اختر الحقائق المؤكدة لهذا المنتج فقط. تحدّد هذه الحقول اقتراحات رمضان، ولا تضيف مخزون تغليف أو خدمات.",
        )}
      </p>
      <label className="field-label">
        {text(locale, "Product type", "نوع المنتج")}
        <select
          name="gifting.productType"
          defaultValue={gifting?.productType || ""}
        >
          <option value="">{text(locale, "Not specified", "غير محدّد")}</option>
          {giftProductTypes.map((value) => (
            <option key={value} value={value}>
              {giftProductTypeLabels[value][locale]}
            </option>
          ))}
        </select>
      </label>
      <div style={grid}>
        <fieldset>
          <legend>{text(locale, "Occasions", "المناسبات")}</legend>
          {(["ramadan", "eid"] as const).map((value) => (
            <label key={value} style={{ display: "block" }}>
              <input
                type="checkbox"
                name={`gifting.${value}`}
                defaultChecked={gifting?.occasions.includes(value)}
              />{" "}
              {value === "ramadan"
                ? text(locale, "Ramadan", "رمضان")
                : text(locale, "Eid", "العيد")}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>{text(locale, "Suitable recipients", "المُهدى إليهم")}</legend>
          {giftRecipients.map((value) => (
            <label key={value} style={{ display: "block" }}>
              <input
                type="checkbox"
                name={`gifting.${value}`}
                defaultChecked={gifting?.recipients.includes(value)}
              />{" "}
              {giftRecipientLabels[value][locale]}
            </label>
          ))}
        </fieldset>
      </div>
      <label style={{ display: "block" }}>
        <input
          type="checkbox"
          name="gifting.sizeRequired"
          defaultChecked={gifting?.sizeRequired}
        />{" "}
        {text(
          locale,
          "Recipient size must be known",
          "يجب معرفة مقاس المُهدى إليه",
        )}
      </label>
      <label style={{ display: "block" }}>
        <input
          type="checkbox"
          name="gifting.giftPackagingIncluded"
          defaultChecked={gifting?.giftPackagingIncluded}
        />{" "}
        {text(
          locale,
          "Gift packaging is included in the stated price",
          "تغليف الهدية مشمول في السعر المحدّد",
        )}
      </label>
    </details>
  );
}

export function VariantGiftingFields({
  variant,
  index,
  locale,
}: {
  variant: VariantInput;
  index: number;
  locale: Locale;
}) {
  const prefix = `v${index}`;
  const [image, setImage] = useState(variant.attributes?.image ?? "");
  return (
    <>
      <label style={{ display: "block", marginTop: 12 }}>
        <input
          type="checkbox"
          name={`${prefix}.soldIndividually`}
          defaultChecked={variant.soldIndividually !== false}
        />{" "}
        {text(locale, "Can be purchased individually", "يمكن شراؤه منفرداً")}
      </label>
      <details
        style={{ marginTop: 16 }}
        open={Boolean(variant.attributes?.image)}
      >
        <summary>
          {text(locale, "Photo for this option", "صورة هذا الخيار")}
        </summary>
        <p className="bag-status">
          {text(
            locale,
            "Use a photograph of this exact option, including its colour and contents. Leave blank to use the product photos. Save the product to apply a change.",
            "استخدم صورة لهذا الخيار تحديداً، بما يشمل لونه ومحتوياته. اترك الحقل فارغاً لاستخدام صور المنتج. احفظ المنتج لتطبيق التغيير.",
          )}
        </p>
        <label className="field-label">
          {text(
            locale,
            "Approved image URL · optional",
            "رابط صورة معتمد · اختياري",
          )}
          <input
            name={`${prefix}.image`}
            value={image}
            onChange={(event) => setImage(event.target.value)}
            maxLength={2048}
            dir="ltr"
            inputMode="url"
            placeholder="https://…public.blob.vercel-storage.com/…webp"
          />
        </label>
        <ProductImageUpload
          locale={locale}
          label={text(
            locale,
            "Upload photo for this option",
            "رفع صورة لهذا الخيار",
          )}
          onUploaded={setImage}
        />
        {isProductImageUrl(image.trim()) && (
          <Image
            src={image.trim()}
            alt={text(
              locale,
              "Selected option photograph",
              "الصورة المختارة للخيار",
            )}
            width={160}
            height={160}
            style={{ objectFit: "contain", maxWidth: "100%" }}
          />
        )}
        {image && (
          <button
            type="button"
            className="button outline"
            onClick={() => setImage("")}
          >
            {text(locale, "Use product photos instead", "استخدام صور المنتج")}
          </button>
        )}
      </details>
      <details style={{ marginTop: 16 }}>
        <summary>
          {text(locale, "Exact option attributes", "خصائص الخيار الدقيقة")}
        </summary>
        <p className="bag-status">
          {text(
            locale,
            "Leave unknown facts blank. Materials and finishes must describe this exact option.",
            "اترك الحقائق غير المعروفة فارغة. يجب أن تصف الخامات والتشطيبات هذا الخيار تحديداً.",
          )}
        </p>
        <div style={grid}>
          <label className="field-label">
            {text(locale, "Size", "المقاس")}
            <input
              name={`${prefix}.size`}
              maxLength={60}
              defaultValue={variant.attributes?.size || ""}
            />
          </label>
          {(
            [
              ["lengthCm", "Length · cm", "الطول · سم", 1000],
              ["volumeMl", "Volume · ml", "الحجم · مل", 100000],
              ["weightG", "Weight · g", "الوزن · غ", 1000000],
            ] as const
          ).map(([key, en, ar, max]) => (
            <label key={key} className="field-label">
              {text(locale, en, ar)}
              <input
                name={`${prefix}.${key}`}
                type="number"
                min="0.01"
                step="0.01"
                max={max}
                defaultValue={variant.attributes?.[key] ?? ""}
              />
            </label>
          ))}
        </div>
        {(
          [
            ["colour", "Colour", "اللون"],
            ["material", "Material", "الخامة"],
            ["finish", "Finish", "التشطيب"],
          ] as const
        ).map(([key, en, ar]) => (
          <div key={key} style={grid}>
            <label className="field-label">
              {en} · English
              <input
                name={`${prefix}.${key}.en`}
                lang="en"
                dir="ltr"
                maxLength={120}
                defaultValue={variant.attributes?.[key]?.en || ""}
              />
            </label>
            <label className="field-label">
              {ar} · العربية
              <input
                name={`${prefix}.${key}.ar`}
                lang="ar"
                dir="rtl"
                maxLength={120}
                defaultValue={variant.attributes?.[key]?.ar || ""}
              />
            </label>
          </div>
        ))}
      </details>
      <details
        style={{ marginTop: 16 }}
        open={variant.inventoryMode === "components"}
      >
        <summary>
          {text(
            locale,
            "Inventory and fixed gift-set contents",
            "المخزون ومحتويات طقم الهدية الثابت",
          )}
        </summary>
        <label className="field-label">
          {text(locale, "Inventory source", "مصدر المخزون")}
          <select
            name={`${prefix}.inventoryMode`}
            defaultValue={variant.inventoryMode || "standalone"}
          >
            <option value="standalone">
              {text(
                locale,
                "This option's physical stock",
                "المخزون الفعلي لهذا الخيار",
              )}
            </option>
            <option value="components">
              {text(
                locale,
                "Fixed components shared with other sales",
                "مكوّنات ثابتة مشتركة مع المبيعات الأخرى",
              )}
            </option>
          </select>
        </label>
        <p className="bag-status">
          {text(
            locale,
            "For a fixed set, enter every physical component (including a stocked box) as SKU,quantity per set. Use physical options only; sets cannot contain another set. The set price above is authoritative and its own stock must be zero. Internal packaging can be active with individual purchase unchecked.",
            "للطقم الثابت، أدخل كل مكوّن فعلي (بما فيه صندوق له مخزون) بصيغة SKU,quantity لكل طقم. استخدم خيارات فعلية فقط؛ لا يمكن إدراج طقم داخل طقم. يُعتمد سعر الطقم أعلاه ويجب أن يكون مخزونه الخاص صفراً. يمكن تفعيل التغليف الداخلي مع إلغاء الشراء المنفرد.",
          )}
        </p>
        <label className="field-label">
          {text(
            locale,
            "Component SKU, quantity per set",
            "رمز المكوّن، الكمية لكل طقم",
          )}
          <textarea
            name={`${prefix}.components`}
            rows={4}
            dir="ltr"
            maxLength={2400}
            defaultValue={(variant.components || [])
              .map(
                (component) =>
                  `${component.sku || component.variantId},${component.quantity}`,
              )
              .join("\n")}
          />
        </label>
      </details>
    </>
  );
}
