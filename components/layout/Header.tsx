'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { shopifyFetch } from '@/lib/shopify'

interface MenuItem {
  id: string
  title: string
  url: string
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [shopName, setShopName] = useState('Shopify')
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHeaderData = async () => {
      try {
        // Fetch shop info for logo/name
        const shopData = await shopifyFetch(`
          {
            shop {
              name
            }
          }
        `)
        
        if (shopData.data?.shop?.name) {
          setShopName(shopData.data.shop.name)
        }

        // Fetch collections to use as menu items
        try {
          const collectionsData = await shopifyFetch(`
            {
              collections(first: 5) {
                nodes {
                  id
                  title
                  handle
                }
              }
            }
          `)

          if (collectionsData.data?.collections?.nodes?.length > 0) {
            const collectionMenuItems = collectionsData.data.collections.nodes.map((collection: any) => ({
              id: collection.id,
              title: collection.title,
              url: `/collections/${collection.handle}`,
            }))
            setMenuItems(collectionMenuItems)
          }
        } catch (menuError) {
          console.warn('Collections query failed:', menuError)
          setMenuItems([])
        }
      } catch (error) {
        console.error('Error fetching header data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchHeaderData()
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  // Default menu items
  const defaultMenuItems: MenuItem[] = [
    { id: '1', title: 'Home', url: '/' },
    { id: '2', title: 'Products', url: '/products' },
    { id: '3', title: 'Collections', url: '/collections' },
    { id: '4', title: 'Blogs', url: '/blogs' },
  ]

  const displayMenuItems = menuItems.length > 0 ? menuItems : defaultMenuItems

  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold hover:text-blue-600 transition-colors">
          {shopName}
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          <li>
            <Link href="/" className="hover:text-blue-600 transition-colors font-medium">
              Home
            </Link>
          </li>
          <li>
            <Link href="/products" className="hover:text-blue-600 transition-colors font-medium">
              Products
            </Link>
          </li>
          {displayMenuItems.map((item) => (
            <li key={item.id}>
              <Link
                href={item.url}
                className="hover:text-blue-600 transition-colors font-medium"
              >
                {item.title}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/blogs" className="hover:text-blue-600 transition-colors font-medium">
              Blogs
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col gap-1.5 p-2 hover:bg-gray-100 rounded"
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-gray-800 transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-gray-800 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-gray-800 transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 border-t animate-in fade-in slide-in-from-top-2">
          <ul className="flex flex-col gap-4 px-4 py-6">
            <li>
              <Link
                href="/"
                className="hover:text-blue-600 transition-colors block font-medium"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="hover:text-blue-600 transition-colors block font-medium"
                onClick={() => setIsOpen(false)}
              >
                Products
              </Link>
            </li>
            {displayMenuItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.url}
                  className="hover:text-blue-600 transition-colors block font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/blogs"
                className="hover:text-blue-600 transition-colors block font-medium"
                onClick={() => setIsOpen(false)}
              >
                Blogs
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}