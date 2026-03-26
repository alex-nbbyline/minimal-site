export default function Footer({ lng }: { lng: string }) {
  const year = new Date().getFullYear()
  const rights = lng === 'zh' ? '版权所有' : 'All rights reserved'
  const privacy = lng === 'zh' ? '隐私政策' : 'Privacy Policy'
  const terms = lng === 'zh' ? '服务条款' : 'Terms of Service'

  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-light tracking-wider text-gray-900 mb-4">MINIMAL</h3>
            <p className="text-sm text-gray-500">
              {lng === 'zh'
                ? '简约美学，品质生活。我们致力于为您带来最优质的产品设计。'
                : 'Minimalist aesthetics, quality life. We bring you the finest product designs.'}
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-4">
              {lng === 'zh' ? '探索' : 'Explore'}
            </h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="/products" className="hover:text-gray-900">{lng === 'zh' ? '产品' : 'Products'}</a></li>
              <li><a href="/about" className="hover:text-gray-900">{lng === 'zh' ? '关于' : 'About'}</a></li>
              <li><a href="/contact" className="hover:text-gray-900">{lng === 'zh' ? '联系' : 'Contact'}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-4">
              {lng === 'zh' ? '支持' : 'Support'}
            </h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gray-900">{lng === 'zh' ? '常见问题' : 'FAQ'}</a></li>
              <li><a href="#" className="hover:text-gray-900">{lng === 'zh' ? '配送信息' : 'Shipping'}</a></li>
              <li><a href="#" className="hover:text-gray-900">{lng === 'zh' ? '退换货' : 'Returns'}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-4">
              {lng === 'zh' ? '联系' : 'Contact'}
            </h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>hello@minimal.com</li>
              <li>+86 123 4567 8900</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {year} MINIMAL. {rights}.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900">{privacy}</a>
            <a href="#" className="hover:text-gray-900">{terms}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
