import type { Locale } from "@/lib/i18n";
import {
  variantAttributeEntries,
  type VariantAttributes as Attributes,
} from "@/lib/product-attributes";

export function VariantAttributes({
  attributes,
  locale,
}: {
  attributes?: Attributes;
  locale: Locale;
}) {
  const entries = variantAttributeEntries(attributes, locale);
  if (!entries.length) return null;
  return (
    <dl
      className="variant-attribute-list"
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr",
        gap: "4px 12px",
        fontSize: ".85rem",
        margin: "10px 0",
      }}
    >
      {entries.map(({ label, value }) => (
        <div key={label} style={{ display: "contents" }}>
          <dt>{label}</dt>
          <dd style={{ margin: 0 }}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
