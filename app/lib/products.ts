import { Product } from '../context/CartContext'

export const products: Product[] = [
  {
    id: '1',
    name: 'Minimalist Watch',
    nameZh: '极简腕表',
    description: 'Clean design meets precision engineering. A timepiece for the modern minimalist.',
    descriptionZh: '简约设计与精密工艺的完美结合。为现代极简主义者打造的时计。',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
    category: 'accessories',
  },
  {
    id: '2',
    name: 'Leather Wallet',
    nameZh: '真皮钱包',
    description: 'Handcrafted from premium leather. Slim profile with ample storage.',
    descriptionZh: '优质皮革手工打造。纤薄外形，充足收纳空间。',
    price: 459,
    image: 'https://images.unsplash.com/photo-1627123424574-18bd08331575?w=800',
    category: 'accessories',
  },
  {
    id: '3',
    name: 'Ceramic Vase',
    nameZh: '陶瓷花瓶',
    description: 'Elegant ceramic vase with matte finish. Perfect for any interior.',
    descriptionZh: '优雅哑光陶瓷花瓶。适合任何室内装饰。',
    price: 289,
    image: 'https://images.unsplash.com/photo-1581783342308-f792ca11df53?w=800',
    category: 'home',
  },
  {
    id: '4',
    name: 'Cotton Throw Blanket',
    nameZh: '棉质盖毯',
    description: 'Soft organic cotton throw. Comfort and style in every thread.',
    descriptionZh: '柔软有机棉盖毯。每一根线都体现舒适与风格。',
    price: 599,
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800',
    category: 'home',
  },
  {
    id: '5',
    name: 'Desk Lamp',
    nameZh: '台灯',
    description: 'Adjustable LED desk lamp with minimalist design. Perfect lighting for work.',
    descriptionZh: '极简设计可调光 LED 台灯。完美工作照明。',
    price: 389,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
    category: 'home',
  },
  {
    id: '6',
    name: 'Canvas Tote Bag',
    nameZh: '帆布手提包',
    description: 'Durable canvas tote for everyday use. Simple, functional, sustainable.',
    descriptionZh: '耐用帆布手提包，适合日常使用。简约、实用、环保。',
    price: 199,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800',
    category: 'accessories',
  },
]

export function getProductTranslations(products: Product[], lng: string) {
  return products.map((p) => ({
    ...p,
    name: lng === 'zh' ? p.nameZh : p.name,
    description: lng === 'zh' ? p.descriptionZh : p.description,
  }))
}
