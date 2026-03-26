'use client'

import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import { products, getProductTranslations } from '../lib/products'

export default function ProductsPage() {
  const [lng, setLng] = useState('zh')
  const [category, setCategory] = useState('all')

  const translatedProducts = getProductTranslations(products, lng)
  const filteredProducts =
    category === 'all'
      ? translatedProducts
      : translatedProducts.filter((p) => p.category === category)

  const categories = [
    { id: 'all', name: lng === 'zh' ? '全部' : 'All' },
    { id: 'accessories', name: lng === 'zh' ? '配饰' : 'Accessories' },
    { id: 'home', name: lng === 'zh' ? '家居' : 'Home' },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentLng={lng} onLanguageChange={setLng} />

      <main className="pt-32 px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
              {lng === 'zh' ? '我们的产品' : 'Our Products'}
            </h1>
            <p className="text-lg text-gray-500">
              {lng === 'zh' ? '精选系列产品' : 'Curated Collection'}
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex justify-center mb-12">
            <div className="flex space-x-2 bg-gray-50 p-1 rounded-lg">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-6 py-2 rounded-md text-sm transition-colors ${
                    category === cat.id
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} lng={lng} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-24">
              <p className="text-gray-500">
                {lng === 'zh' ? '暂无产品' : 'No products found'}
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer lng={lng} />
    </div>
  )
}
