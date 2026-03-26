# MINIMAL - 品牌展示独立站

一个极简风格的 Next.js 品牌展示网站，支持多语言（中文/英文）、产品展示、购物车和结账功能。

## 🚀 功能特性

- ✅ **Next.js 14** - 使用 App Router
- ✅ **TypeScript** - 类型安全
- ✅ **Tailwind CSS** - 极简设计风格
- ✅ **多语言支持** - 中文/英文切换 (i18n)
- ✅ **购物车功能** - 添加、删除、更新数量（本地存储）
- ✅ **结账流程** - 完整的结账表单
- ✅ **响应式设计** - 适配手机、平板、桌面
- ✅ **产品筛选** - 按类别筛选产品

## 📁 项目结构

```
standalone-site/
├── app/
│   ├── components/      # 可复用组件
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ProductCard.tsx
│   ├── context/         # React Context
│   │   └── CartContext.tsx
│   ├── i18n/            # 国际化配置
│   │   └── locales/
│   │       ├── zh/
│   │       └── en/
│   ├── lib/             # 工具函数和数据
│   │   └── products.ts
│   ├── about/           # 关于页面
│   ├── cart/            # 购物车页面
│   ├── checkout/        # 结账页面
│   ├── contact/         # 联系页面
│   ├── products/        # 产品列表页面
│   ├── globals.css      # 全局样式
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 首页
├── public/              # 静态资源
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🛠️ 快速开始

### 1. 安装依赖

```bash
cd standalone-site
npm install
```

### 2. 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 3. 构建生产版本

```bash
npm run build
npm start
```

## 🎨 自定义

### 修改产品信息

编辑 `app/lib/products.ts` 文件，添加或修改产品：

```typescript
export const products: Product[] = [
  {
    id: '1',
    name: 'Product Name',
    nameZh: '产品名称',
    description: 'Description in English',
    descriptionZh: '中文描述',
    price: 999,
    image: 'https://...',
    category: 'accessories', // 或 'home'
  },
]
```

### 修改翻译

编辑 `app/i18n/locales/zh/translation.json` 和 `en/translation.json`

### 修改品牌名称

搜索并替换 `MINIMAL` 为你的品牌名称。

## 📦 部署

### Vercel (推荐)

**一键部署：**

1. 安装 Vercel CLI：
```bash
npm install -g vercel
```

2. 登录 Vercel：
```bash
vercel login
```

3. 部署项目：
```bash
cd standalone-site
vercel
```

4. 生产发布：
```bash
vercel --prod
```

**或使用 GitHub 自动部署：**

1. 将代码推送到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 点击 "New Project"
4. 导入 GitHub 仓库
5. 点击 "Deploy"

### Docker

```bash
docker build -t minimal-site .
docker run -p 3000:3000 minimal-site
```

## 🎯 技术栈

- **框架**: Next.js 14
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **状态管理**: Zustand
- **国际化**: i18next + react-i18next
- **图标**: Lucide React

## 📝 待办事项

- [ ] 接入真实支付（支付宝/微信支付/Stripe）
- [ ] 添加用户登录/注册
- [ ] 后台管理系统
- [ ] 订单管理
- [ ] 产品搜索功能
- [ ] 产品评价系统

## 📄 许可证

MIT License

---

**祝你使用愉快！** 🎉
