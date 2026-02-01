import ProductCard from "@/components/product/ProductCard";
import { shopifyFetch, getBlogs } from "@/lib/shopify";
import Link from "next/link";

export default async function Home() {
  // Fetch products
  const productsData = await shopifyFetch(`
    {
      products(first: 5) {
        nodes {
          id
          title
          description
          featuredImage {
            url
            altText
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          handle
        }
      }
    }
  `);

  // Fetch collections
  const collectionsData = await shopifyFetch(`
    {
      collections(first: 5) {
        nodes {
          id
          title
          handle
          image {
            url
            altText
          }
        }
      }
    }
  `);

  // Fetch blogs
  let blogs = [];
  try {
    const blogsData = await getBlogs();
    blogs = blogsData || [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
    blogs = [];
  }

  const products = productsData.data.products.nodes;
  const collections = collectionsData.data.collections.nodes;

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="mb-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Shopify</h1>
        <p className="text-gray-600 text-lg">Discover amazing products, collections, and insights</p>
      </section>

      {/* Featured Products Section */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <Link href="/products" className="text-blue-600 hover:text-blue-800 font-semibold">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {products?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Collections Section */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Collections</h2>
          <Link href="/collections" className="text-blue-600 hover:text-blue-800 font-semibold">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {collections?.map((collection) => (
            <Link key={collection.id} href={`/collections/${collection.handle}`}>
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                <div className="relative w-full h-48 bg-gray-200">
                  {collection.image && (
                    <img 
                      src={collection.image.url} 
                      alt={collection.image.altText} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600">
                    {collection.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Blogs Section */}
      {blogs.length > 0 && (
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Latest Blog Posts</h2>
            <Link href="/blogs" className="text-blue-600 hover:text-blue-800 font-semibold">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.slice(0, 3).map((blog) => (
              <Link key={blog.id} href={`/blogs/${blog.handle}`}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 mb-2">
                      {blog.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3">
                      {blog.excerpt}
                    </p>
                    <span className="text-blue-600 text-sm mt-4 inline-block hover:underline">
                      Read More →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}