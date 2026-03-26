'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCart } from '../context/CartContext'

export default function CheckoutPage() {
  const [lng, setLng] = useState('zh')
  const router = useRouter()
  const { items, totalPrice, clearCart } = useCart()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  const shipping = totalPrice() > 500 ? 0 : 20
  const finalTotal = totalPrice() + (items.length > 0 ? shipping : 0)

  const checkoutText = {
    zh: {
      title: '结账',
      backToCart: '返回购物车',
      shippingInfo: '配送信息',
      paymentInfo: '支付信息',
      placeOrder: '提交订单',
      success: '订单提交成功！',
      orderNumber: '订单号',
      continueShopping: '继续购物',
      name: '姓名',
      email: '邮箱',
      phone: '电话',
      address: '地址',
      city: '城市',
      postalCode: '邮编',
      cardNumber: '卡号',
      expiry: '有效期',
      cvv: '安全码',
      subtotal: '小计',
      shipping: '运费',
      freeShipping: '免运费',
      total: '总计',
    },
    en: {
      title: 'Checkout',
      backToCart: 'Back to Cart',
      shippingInfo: 'Shipping Information',
      paymentInfo: 'Payment Information',
      placeOrder: 'Place Order',
      success: 'Order placed successfully!',
      orderNumber: 'Order Number',
      continueShopping: 'Continue Shopping',
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      city: 'City',
      postalCode: 'Postal Code',
      cardNumber: 'Card Number',
      expiry: 'Expiry',
      cvv: 'CVV',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      freeShipping: 'Free Shipping',
      total: 'Total',
    },
  }

  const text = checkoutText[lng as 'zh' | 'en'] || checkoutText.zh

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const orderNum = `ORD-${Date.now().toString(36).toUpperCase()}`
    setOrderNumber(orderNum)
    setOrderPlaced(true)
    clearCart()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (items.length === 0 && !orderPlaced) {
    router.push('/cart')
    return null
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar currentLng={lng} onLanguageChange={setLng} />
        <main className="pt-32 px-6 pb-24">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-green-50 border border-green-200 rounded-lg p-12">
              <div className="text-6xl mb-4">🎉</div>
              <h1 className="text-2xl font-light text-gray-900 mb-4">{text.success}</h1>
              <p className="text-gray-600 mb-2">{text.orderNumber}:</p>
              <p className="text-2xl font-mono text-gray-900 mb-8">{orderNumber}</p>
              <p className="text-sm text-gray-500 mb-8">
                {lng === 'zh'
                  ? '我们已发送确认邮件到您的邮箱。'
                  : 'We have sent a confirmation email to your inbox.'}
              </p>
              <button
                onClick={() => router.push('/products')}
                className="bg-gray-900 text-white px-8 py-3 rounded-md hover:bg-gray-800 transition-colors"
              >
                {text.continueShopping}
              </button>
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Forms */}
            <div className="space-y-8">
              {/* Shipping Info */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">{text.shippingInfo}</h2>
                <form className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder={text.name}
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder={text.email}
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder={text.phone}
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder={text.address}
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="city"
                      placeholder={text.city}
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                      required
                    />
                    <input
                      type="text"
                      name="postalCode"
                      placeholder={text.postalCode}
                      value={formData.postalCode}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                      required
                    />
                  </div>
                </form>
              </div>

              {/* Payment Info */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">{text.paymentInfo}</h2>
                <form className="space-y-4">
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder={text.cardNumber}
                    value={formData.cardNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="expiry"
                      placeholder={text.expiry}
                      value={formData.expiry}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                      required
                    />
                    <input
                      type="text"
                      name="cvv"
                      placeholder={text.cvv}
                      value={formData.cvv}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                      required
                    />
                  </div>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  {lng === 'zh' ? '订单摘要' : 'Order Summary'}
                </h2>
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {lng === 'zh' ? item.nameZh : item.name} x {item.quantity}
                      </span>
                      <span className="text-gray-900">¥{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 pt-4 space-y-2">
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
                  <div className="border-t border-gray-200 pt-2 flex justify-between text-lg font-medium text-gray-900">
                    <span>{text.total}</span>
                    <span>¥{finalTotal}</span>
                  </div>
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full mt-6 bg-gray-900 text-white py-3 rounded-md hover:bg-gray-800 transition-colors"
                >
                  {text.placeOrder}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer lng={lng} />
    </div>
  )
}
