'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductCard from './components/ProductCard'
import { products, getProductTranslations } from './lib/products'

export default function Home() {
  const [lng, setLng] = useState('zh')

  const translatedProducts = getProductTranslations(products, lng).slice(0, 4)

  const heroContent = {
    zh: {
      title: '简约美学，品质生活',
      subtitle: '我们致力于为您带来最优质的产品设计，每一件作品都经过精心打磨',
      cta: '探索产品',
    },
    en: {
      title: 'Minimalist Aesthetics, Quality Life',
      subtitle: 'We are committed to bringing you the finest product designs, each piece carefully crafted',
      cta: 'Explore Products',
    },
  }

  const content = heroContent[lng as 'zh' | 'en'] || heroContent.zh

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentLng={lng} onLanguageChange={setLng} />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center bg-gray-50">
          <div className="text-center px-6 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-6 tracking-tight">
              {content.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
              {content.subtitle}
            </p>
            <Link
              href="/products"
              className="inline-flex items-center space-x-2 bg-gray-900 text-white px-8 py-4 rounded-md hover:bg-gray-800 transition-colors"
            >
              <span>{content.cta}</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
                {lng === 'zh' ? '精选产品' : 'Featured Products'}
              </h2>
              <p className="text-gray-500">
                {lng === 'zh' ? '精心挑选的系列产品' : 'Carefully curated collection'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {translatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} lng={lng} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Link
                href="/products"
                className="inline-flex items-center space-x-2 text-gray-900 hover:text-gray-600 transition-colors"
              >
                <span>{lng === 'zh' ? '查看全部产品' : 'View All Products'}</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-24 px-6 bg-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-6">
              {lng === 'zh' ? '关于 MINIMAL' : 'About MINIMAL'}
            </h2>
            <p className="text-lg text-gray-500 mb-8">
              {lng === 'zh'
                ? '我们相信少即是多。每一件产品都经过精心设计，追求极致的简约与实用。没有多余的装饰，只有纯粹的美学与功能。'
                : 'We believe less is more. Every product is carefully designed, pursuing ultimate minimalism and functionality. No unnecessary decoration, only pure aesthetics and function.'}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center space-x-2 text-gray-900 hover:text-gray-600 transition-colors"
            >
              <span>{lng === 'zh' ? '了解更多' : 'Learn More'}</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>

      <Footer lng={lng} />
    </div>
  )
}
