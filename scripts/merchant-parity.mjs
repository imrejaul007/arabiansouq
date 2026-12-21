// Read the store's own generated XML format. Never follow a URL supplied by a
// feed until it matches a product canonical in this site's sitemap.
function decode(value) {
  return value.replace(
    /&(amp|apos|quot|lt|gt|#x27|#39);/g,
    (_, name) =>
      ({
        amp: "&",
        apos: "'",
        quot: '"',
        lt: "<",
        gt: ">",
        "#x27": "'",
        "#39": "'",
      })[name],
  );
}
function field(xml, name) {
  const matches = [
    ...xml.matchAll(
      new RegExp("<g:" + name + ">([^<]*)</g:" + name + ">", "g"),
    ),
  ];
  if (matches.length !== 1 || !matches[0][1].trim())
    throw Error("missing or duplicate " + name);
  return decode(matches[0][1]);
}
function amount(value) {
  if (!/^\d+\.\d{2} AED$/.test(value)) throw Error("invalid AED amount");
  return Number(value.slice(0, -4));
}
export function feedItem(xml, origin, locale, sitemap) {
  const shipping = xml.match(/<g:shipping>([\s\S]*?)<\/g:shipping>/)?.[1];
  if (!shipping || field(shipping, "country") !== "AE")
    throw Error("missing UAE shipping");
  const item = xml.replace(/<g:shipping>[\s\S]*?<\/g:shipping>/g, "");
  const id = field(item, "id"),
    link = field(item, "link"),
    canonical = field(item, "canonical_link");
  const url = new URL(link);
  if (
    url.origin !== origin ||
    url.username ||
    url.password ||
    url.hash ||
    !url.pathname.startsWith("/" + locale + "/products/") ||
    !/^[^/]+$/.test(url.pathname.split("/products/").slice(1).join("/")) ||
    canonical !== origin + url.pathname ||
    !sitemap.has(canonical) ||
    link !== canonical + "?" + new URLSearchParams({ variant: id })
  )
    throw Error("invalid variant URL or unlisted canonical");
  const detail = [
    ...item.matchAll(/<g:product_detail>([\s\S]*?)<\/g:product_detail>/g),
  ].find((m) => field(m[1], "attribute_name") === "SKU");
  if (!detail) throw Error("missing SKU");
  const sku = field(detail[1], "attribute_value");
  const stock = field(item, "availability"),
    price = amount(field(item, "price")),
    image = field(item, "image_link");
  if (
    !["in_stock", "out_of_stock"].includes(stock) ||
    price <= 0 ||
    new URL(image).protocol !== "https:"
  )
    throw Error("invalid stock, price or image");
  return {
    id,
    locale,
    link,
    canonical,
    sku,
    price,
    image,
    stock,
    shipping: amount(field(shipping, "price")),
  };
}

export function compareLanding(item, html) {
  const issues = [];
  const products = [];
  for (const [, json] of html.matchAll(
    /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    const node = JSON.parse(json);
    if (node["@type"] === "ProductGroup") products.push(...node.hasVariant);
    if (node["@type"] === "Product") products.push(node);
  }
  const matches = products.filter((p) => p.url === item.link);
  if (matches.length !== 1)
    return ["missing or duplicate selected product schema"];
  const product = matches[0],
    offer = product.offers;
  if (product.sku?.trim() !== item.sku) issues.push("schema SKU");
  if (product.image?.[0] !== item.image) issues.push("primary image");
  const src = html.match(
    /<div class="pdp-main-image">[\s\S]*?<img\b[^>]*\ssrc="([^"]+)"/,
  )?.[1];
  if (src) {
    const imageUrl = new URL(decode(src), item.canonical);
    const original =
      imageUrl.pathname === "/_next/image" &&
      imageUrl.origin === new URL(item.canonical).origin
        ? imageUrl.searchParams.get("url")
        : imageUrl.href;
    if (!original || new URL(original, item.canonical).href !== item.image)
      issues.push("visible image");
  } else issues.push("visible image");
  if (offer?.["@type"] !== "Offer" || offer?.url !== item.link)
    issues.push("offer URL");
  if (offer?.price !== item.price || offer?.priceCurrency !== "AED")
    issues.push("offer price");
  const available = item.stock === "in_stock";
  if (
    offer?.availability !==
    "https://schema.org/" + (available ? "InStock" : "OutOfStock")
  )
    issues.push("offer availability");
  const rate = offer?.shippingDetails?.find(
    (d) => d.shippingDestination?.addressCountry === "AE",
  )?.shippingRate;
  if (rate?.currency !== "AED" || rate.value !== item.shipping)
    issues.push("UAE shipping");
  const selected = [...html.matchAll(/<a\b[^>]*>/g)].some(
    ([tag]) =>
      tag.includes('aria-current="true"') &&
      tag.includes(
        'href="' + item.link.slice(new URL(item.link).origin.length) + '"',
      ),
  );
  if (!selected) issues.push("selected variant");
  const button = html.match(
    /<button\b[^>]*class="button dark add-bag"[^>]*>/,
  )?.[0];
  const enquiry = [
    ...html.matchAll(/<a\b[^>]*class="button dark add-bag"[^>]*>/g),
  ].some(([tag]) => {
    const href = tag.match(/href="([^"]+)"/)?.[1];
    if (!href) return false;
    const target = new URL(decode(href), item.canonical);
    return (
      target.origin === new URL(item.canonical).origin &&
      target.pathname === "/" + item.locale + "/contact" &&
      target.hash === "#gift-enquiry" &&
      target.searchParams.get("topic") === "gift-advice" &&
      target.searchParams.get("option") === item.id &&
      target.searchParams.get("piece") ===
        decodeURIComponent(new URL(item.canonical).pathname.split("/").pop())
    );
  });
  if (
    available
      ? !button || /\sdisabled\b/.test(button) || enquiry
      : Boolean(button) || !enquiry
  )
    issues.push("purchase button");
  const sku = decode(
    html.match(
      /<p class="product-reference">[\s\S]*?<bdi dir="ltr">([^<]+)<\/bdi>/,
    )?.[1] ?? "",
  );
  if (sku !== item.sku) issues.push("visible SKU");
  const price = html.match(/<div class="pdp-price">([^<]*)</)?.[1];
  const expected = new Intl.NumberFormat(item.locale + "-AE", {
    style: "currency",
    currency: "AED",
    minimumFractionDigits: Number.isInteger(item.price) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(item.price);
  if (price !== expected) issues.push("visible price");
  return issues;
}
