'use client'

import { useState } from 'react'

interface Product {
  id: string
  title: string
  description: string
  priceRange: {
    minVariantPrice: {
      amount: string
      currencyCode: string
    }
  }
}

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    console.log(`Added ${quantity} of ${product.title} to cart`)
  }

  const handleQuantityChange = (value: number) => {
    if (value > 0) {
      setQuantity(value)
    }
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">{product.title}</h1>

      <p className="text-3xl font-bold text-gray-900 mb-6">
        ₹{product.priceRange.minVariantPrice.amount}
      </p>

      <p className="text-gray-600 text-lg mb-8 leading-relaxed">
        {product.description}
      </p>

      {/* Quantity Selector */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Quantity</label>
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            -
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
            className="w-16 px-3 py-2 border rounded-lg text-center"
            min="1"
          />
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold text-lg transition-colors"
      >
        Add to Cart ({quantity})
      </button>
    </div>
  )
}