import React from 'react'
import Link from 'next/link'

interface Product {
  id: string
  title: string
  description: string
  featuredImage: {
    url: string
    altText: string
  }
  priceRange: {
    minVariantPrice: {
      amount: string
      currencyCode: string
    }
  }
  handle: string
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image */}
      <Link href={`/products/${product.handle}`}>
        <div className="relative w-full h-64 bg-gray-200">
          <img
            src={product.featuredImage?.url}
            alt={product.featuredImage?.altText || product.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link href={`/products/${product.handle}`}>
          <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 truncate">
            {product.title}
          </h3>
        </Link>

        <p className="text-gray-600 text-sm mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Price */}
        <div className="mt-4 flex justify-between items-center">
          <span className="text-2xl font-bold text-gray-900">
            ₹{product.priceRange.minVariantPrice.amount}
          </span>
          <span className="text-xs text-gray-500">
            {product.priceRange.minVariantPrice.currencyCode}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
          Add to Cart
        </button>
      </div>
    </div>
  )
}