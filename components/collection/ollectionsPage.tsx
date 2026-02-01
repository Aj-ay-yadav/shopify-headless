import CollectionCard from '@/components/collection/CollectionCard'
import { shopifyFetch } from '@/lib/shopify'
import Link from 'next/link'

export default async function CollectionsPage() {
  const collectionsData = await shopifyFetch(`
    {
      collections(first: 20) {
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
  `)

  const collections = collectionsData.data.collections.nodes

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <Link href="/" className="text-blue-600 hover:text-blue-800">
          ← Back to Home
        </Link>
      </div>

      <h1 className="text-4xl font-bold mb-12">Collections</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {collections.map((collection) => (
          <CollectionCard key={collection.id} collection={collection} />
        ))}
      </div>
    </main>
  )
}