'use client'

import Link from 'next/link'
import { ShoppingBag, Globe } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

interface NavbarProps {
  currentLng: string
  onLanguageChange: (lng: string) => void
}

export default function Navbar({ currentLng, onLanguageChange }: NavbarProps) {
  const { totalItems } = useCart()
  const [showLangMenu, setShowLangMenu] = useState(false)

  const navItems = {
    zh: [
      { href: '/', label: '首页' },
      { href: '/products', label: '产品' },
      { href: '/about', label: '关于' },
      { href: '/contact', label: '联系' },
    ],
    en: [
      { href: '/', label: 'Home' },
      { href: '/products', label: 'Products' },
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
    ],
  }

  const items = navItems[currentLng as 'zh' | 'en'] || navItems.zh
  const cartLabel = currentLng === 'zh' ? '购物车' : 'Cart'

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-light tracking-wider text-gray-900">
            MINIMAL
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900"
              >
                <Globe size={18} />
                <span>{currentLng.toUpperCase()}</span>
              </button>
              {showLangMenu && (
                <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-100 py-2 min-w-[80px]">
                  {['zh', 'en'].map((lng) => (
                    <button
                      key={lng}
                      onClick={() => {
                        onLanguageChange(lng)
                        setShowLangMenu(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                        currentLng === lng ? 'text-gray-900 font-medium' : 'text-gray-600'
                      }`}
                    >
                      {lng === 'zh' ? '中文' : 'English'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="/cart" className="relative flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ShoppingBag size={20} />
              {totalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems()}
                </span>
              )}
              <span className="hidden sm:inline text-sm">{cartLabel}</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
