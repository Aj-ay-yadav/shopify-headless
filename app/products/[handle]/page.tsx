import { shopifyFetch } from '@/lib/shopify'
import Link from 'next/link'
import ProductDetail from '@/components/product/ProductDetail'

interface Props {
  params: Promise<{
    handle: string
  }>
}

export default async function ProductDetailPage({ params }: Props) {
  const { handle } = await params

  const productData = await shopifyFetch(`
    {
      productByHandle(handle: "${handle}") {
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
      }
    }
  `)

  const product = productData.data.productByHandle

  if (!product) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-12">
        <Link href="/products" className="text-blue-600 hover:text-blue-800">
          ← Back to Products
        </Link>
        <p className="mt-4 text-lg">Product not found</p>
      </main>
    )
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <Link href="/products" className="text-blue-600 hover:text-blue-800 mb-8 inline-block">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="bg-gray-200 rounded-lg overflow-hidden">
          <img
            src={product.featuredImage?.url}
            alt={product.featuredImage?.altText || product.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Details - Client Component */}
        <ProductDetail product={product} />
      </div>
    </main>
  )
}