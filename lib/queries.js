export const PRODUCTS_QUERY = `
query Products {
  products(first: 20) {
    nodes {
      id
      title
      handle
      description
      featuredImage { url altText }
      priceRange {
        minVariantPrice { amount currencyCode }
      }
    }
  }
}
`;

export const COLLECTIONS_QUERY = `
query Collections {
  collections(first: 10) {
    nodes {
      id
      title
      handle
      image { url altText }
    }
  }
}
`;

export const COLLECTION_DETAIL_QUERY = `
query CollectionDetail($handle: String!) {
  collection(handle: $handle) {
    title
    products(first: 20) {
      nodes {
        id
        title
        handle
        featuredImage { url }
      }
    }
  }
}
`;

export const PRODUCT_DETAIL_QUERY = `
query ProductDetail($handle: String!) {
  product(handle: $handle) {
    title
    description
    featuredImage { url }
    priceRange {
      minVariantPrice { amount currencyCode }
    }
  }
}
`;

export const BLOGS_QUERY = `
query Blogs {
  blogs(first: 1) {
    nodes {
      articles(first: 10) {
        nodes {
          id
          title
          handle
          excerpt
        }
      }
    }
  }
}
`;

export const SHOP_INFO_QUERY = `
query ShopInfo {
  shop {
    name
    description
    primaryDomain {
      url
    }
  }
}
`;

export const MENU_QUERY = `
query GetMenu($handle: String!) {
  menu(handle: $handle) {
    items {
      id
      title
      url
      items {
        id
        title
        url
      }
    }
  }
}
`;

export const NAVIGATION_MENUS_QUERY = `
query NavigationMenus {
  menus(first: 5) {
    nodes {
      handle
      title
      items {
        id
        title
        url
        items {
          id
          title
          url
        }
      }
    }
  }
}
`;