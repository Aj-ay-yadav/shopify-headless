import ProductCard from '@/components/product/ProductCard'
import { shopifyFetch } from '@/lib/shopify'
import Link from 'next/link'

export default async function ProductsPage() {
  const productsData = await shopifyFetch(`
    {
      products(first: 50) {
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
  `)

  const products = productsData.data.products.nodes

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <Link href="/" className="text-blue-600 hover:text-blue-800">
          ← Back to Home
        </Link>
      </div>

      <h1 className="text-4xl font-bold mb-12">All Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  )
}