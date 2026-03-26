'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product, useCart } from '../context/CartContext'

interface ProductCardProps {
  product: Product
  lng: string
}

export default function ProductCard({ product, lng }: ProductCardProps) {
  const { addItem } = useCart()

  const displayName = lng === 'zh' ? product.nameZh : product.name
  const displayDescription = lng === 'zh' ? product.descriptionZh : product.description

  return (
    <div className="group">
      <div className="relative aspect-square overflow-hidden bg-gray-50 rounded-lg mb-4">
        <Image
          src={product.image}
          alt={displayName}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
      </div>
      <div className="space-y-2">
        <h3 className="font-medium text-gray-900">{displayName}</h3>
        <p className="text-sm text-gray-500 line-clamp-2">{displayDescription}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-gray-900 font-medium">¥{product.price}</span>
          <button
            onClick={() => addItem(product)}
            className="text-sm bg-gray-900 text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors"
          >
            {lng === 'zh' ? '加入购物车' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
