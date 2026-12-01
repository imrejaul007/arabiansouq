export const ADMIN_OVERVIEW_QUERY = `
  query ArabianSouqAdminOverview($ordersQuery: String!) {
    products(first: 30, sortKey: UPDATED_AT, reverse: true) {
      nodes { id title status totalInventory }
    }
    orders(first: 15, sortKey: CREATED_AT, reverse: true, query: $ordersQuery) {
      nodes {
        id name createdAt displayFinancialStatus
        currentTotalPriceSet { shopMoney { amount currencyCode } }
      }
    }
    productsCount(limit: 10000) { count precision }
    ordersCount(query: $ordersQuery, limit: 10000) { count precision }
  }
`;

export const ADMIN_PRODUCT_STATUS_MUTATION = `
  mutation ArabianSouqProductStatus($product: ProductUpdateInput!) {
    productUpdate(product: $product) {
      product { id title status }
      userErrors { field }
    }
  }
`;
