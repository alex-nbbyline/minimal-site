'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const [lng, setLng] = useState('zh')
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart()

  const shipping = totalPrice() > 500 ? 0 : 20
  const finalTotal = totalPrice() + (totalItems() > 0 ? shipping : 0)

  const cartText = {
    zh: {
      title: '购物车',
      empty: '购物车是空的',
      continueShopping: '继续购物',
      subtotal: '小计',
      shipping: '运费',
      freeShipping: '免运费',
      total: '总计',
      checkout: '结账',
      remove: '移除',
      emptyCart: '清空购物车',
    },
    en: {
      title: 'Shopping Cart',
      empty: 'Your cart is empty',
      continueShopping: 'Continue Shopping',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      freeShipping: 'Free Shipping',
      total: 'Total',
      checkout: 'Checkout',
      remove: 'Remove',
      emptyCart: 'Empty Cart',
    },
  }

  const text = cartText[lng as 'zh' | 'en'] || cartText.zh

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar currentLng={lng} onLanguageChange={setLng} />
        <main className="pt-32 px-6 pb-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gray-50 rounded-lg p-12">
              <h1 className="text-2xl font-light text-gray-900 mb-4">{text.empty}</h1>
              <Link
                href="/products"
                className="inline-flex items-center space-x-2 bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors"
              >
                <ArrowLeft size={18} />
                <span>{text.continueShopping}</span>
              </Link>
            </div>
          </div>
        </main>
        <Footer lng={lng} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentLng={lng} onLanguageChange={setLng} />

      <main className="pt-32 px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-light text-gray-900 mb-8">{text.title}</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center space-x-4 bg-gray-50 rounded-lg p-4"
                >
                  <div className="relative w-24 h-24 flex-shrink-0 bg-white rounded-md overflow-hidden">
                    <Image
                      src={item.image}
                      alt={lng === 'zh' ? item.nameZh : item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">
                      {lng === 'zh' ? item.nameZh : item.name}
                    </h3>
                    <p className="text-sm text-gray-500">¥{item.price}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-gray-200 rounded-md transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-gray-200 rounded-md transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  {lng === 'zh' ? '订单摘要' : 'Order Summary'}
                </h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>{text.subtotal}</span>
                    <span>¥{totalPrice()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>{text.shipping}</span>
                    <span className={shipping === 0 ? 'text-green-600' : ''}>
                      {shipping === 0 ? text.freeShipping : `¥${shipping}`}
                    </span>
                  </div>
                  {totalPrice() < 500 && (
                    <p className="text-sm text-gray-500">
                      {lng === 'zh'
                        ? `再买 ¥${500 - totalPrice()} 免运费`
                        : `Add ¥${500 - totalPrice()} more for free shipping`}
                    </p>
                  )}
                  <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-medium text-gray-900">
                    <span>{text.total}</span>
                    <span>¥{finalTotal}</span>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  className="w-full block text-center bg-gray-900 text-white py-3 rounded-md hover:bg-gray-800 transition-colors"
                >
                  {text.checkout}
                </Link>
                <Link
                  href="/products"
                  className="w-full block text-center text-gray-600 py-3 hover:text-gray-900 transition-colors"
                >
                  {text.continueShopping}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer lng={lng} />
    </div>
  )
}
