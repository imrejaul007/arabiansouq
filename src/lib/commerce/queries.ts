/** Validated against the bundled Shopify Storefront 2026-10 schema. */
function productFields(variantCount: number, imageCount: number) {
  return `
  id handle title description vendor productType availableForSale
  seo { title description }
  featuredImage { url altText width height }
  images(first: ${imageCount}) { nodes { url altText width height } }
  priceRange {
    minVariantPrice { amount currencyCode }
    maxVariantPrice { amount currencyCode }
  }
  variants(first: ${variantCount}) {
    nodes {
      id title availableForSale
      price { amount currencyCode }
      selectedOptions { name value }
    }
    pageInfo { hasNextPage endCursor }
  }
`;
}

export const PRODUCT_FIELDS = productFields(100, 8);

export const CATALOG_QUERY = `
  query ArabianSouqCatalog($first: Int!, $after: String, $query: String, $language: LanguageCode!, $country: CountryCode!, $sortKey: ProductSortKeys!, $reverse: Boolean!)
    @inContext(language: $language, country: $country) {
    products(first: $first, after: $after, query: $query, sortKey: $sortKey, reverse: $reverse) {
      nodes { ${productFields(1, 1)} }
      pageInfo { hasNextPage endCursor }
    }
  }
`;

export const PRODUCT_QUERY = `
  query ArabianSouqProduct($handle: String!, $language: LanguageCode!, $country: CountryCode!)
    @inContext(language: $language, country: $country) {
    product(handle: $handle) { ${PRODUCT_FIELDS} }
  }
`;

export const CHECKOUT_MUTATION = `
  mutation ArabianSouqCheckout($input: CartInput!, $language: LanguageCode!)
    @inContext(language: $language) {
    cartCreate(input: $input) {
      cart {
        checkoutUrl
        totalQuantity
        lines(first: 50) {
          nodes {
            quantity
            merchandise { ... on ProductVariant { id availableForSale } }
          }
        }
      }
      userErrors { code }
      warnings { code }
    }
  }
`;
