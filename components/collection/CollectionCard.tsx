import React from 'react'
import Link from 'next/link'

interface Collection {
  id: string
  title: string
  handle: string
  image: {
    url: string
    altText: string
  }
}

interface CollectionCardProps {
  collection: Collection
}

export default function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <Link href={`/collections/${collection.handle}`}>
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
  )
}