const domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN;
const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN;

console.log("Domain:", domain); // should print gift-humper.myshopify.com
console.log("Token:", token);   // should print your token

export async function shopifyFetch(query, variables = {}) {
  const response = await fetch(`https://${domain}/api/2024-01/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch from Shopify Storefront API");
  }

  return response.json();
}

import {
  PRODUCTS_QUERY,
  COLLECTIONS_QUERY,
  COLLECTION_DETAIL_QUERY,
  PRODUCT_DETAIL_QUERY,
  BLOGS_QUERY,
} from "./queries";

export async function getProducts() {
  const res = await shopifyFetch(PRODUCTS_QUERY);
  return res.data.products.nodes;
}

export async function getCollections() {
  const res = await shopifyFetch(COLLECTIONS_QUERY);
  return res.data.collections.nodes;
}

export async function getCollectionByHandle(handle) {
  const res = await shopifyFetch(COLLECTION_DETAIL_QUERY, { handle });
  return res.data.collection;
}

export async function getProductByHandle(handle) {
  const res = await shopifyFetch(PRODUCT_DETAIL_QUERY, { handle });
  return res.data.product;
}

export async function getBlogs() {
  const res = await shopifyFetch(BLOGS_QUERY);
  return res.data.blogs.nodes[0].articles.nodes;
}
