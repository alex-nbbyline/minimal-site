'use client'

import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function AboutPage() {
  const [lng, setLng] = useState('zh')

  const content = {
    zh: {
      title: '关于 MINIMAL',
      subtitle: '少即是多',
      story: '我们的故事',
      storyText: `MINIMAL 成立于 2024 年，源于一个简单的信念：真正的好设计应该是简约的、实用的、经得起时间考验的。

在这个过度包装、过度设计的时代，我们选择回归本质。每一件产品都经过精心打磨，去除多余的装饰，只留下最纯粹的功能与美学。

我们相信，好的设计不应该让人感到压力，而应该融入生活，成为日常的一部分。`,
      values: '我们的价值观',
      value1: '简约设计',
      value1Desc: '去除多余，保留本质',
      value2: '优质材料',
      value2Desc: '精选可持续材料',
      value3: '精湛工艺',
      value3Desc: '注重每一个细节',
      team: '联系我们',
    },
    en: {
      title: 'About MINIMAL',
      subtitle: 'Less is More',
      story: 'Our Story',
      storyText: `MINIMAL was founded in 2024, born from a simple belief: truly good design should be minimal, functional, and stand the test of time.

In an era of over-packaging and over-designing, we choose to return to essentials. Every product is carefully crafted, removing unnecessary decoration, keeping only the purest function and aesthetics.

We believe good design should not create pressure, but blend into life, becoming part of everyday routine.`,
      values: 'Our Values',
      value1: 'Minimal Design',
      value1Desc: 'Remove excess, keep essence',
      value2: 'Quality Materials',
      value2Desc: 'Carefully selected sustainable materials',
      value3: 'Craftsmanship',
      value3Desc: 'Attention to every detail',
      team: 'Contact Us',
    },
  }

  const text = content[lng as 'zh' | 'en'] || content.zh

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentLng={lng} onLanguageChange={setLng} />

      <main className="pt-32 px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">{text.title}</h1>
            <p className="text-xl text-gray-500">{text.subtitle}</p>
          </div>

          <div className="prose prose-lg mx-auto text-gray-600">
            <h2 className="text-2xl font-light text-gray-900 mb-4">{text.story}</h2>
            <div className="space-y-4 whitespace-pre-line">{text.storyText}</div>
          </div>

          <div className="mt-24">
            <h2 className="text-2xl font-light text-gray-900 mb-8 text-center">{text.values}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="font-medium text-gray-900 mb-2">{text.value1}</h3>
                <p className="text-sm text-gray-500">{text.value1Desc}</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">🌿</div>
                <h3 className="font-medium text-gray-900 mb-2">{text.value2}</h3>
                <p className="text-sm text-gray-500">{text.value2Desc}</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">🔨</div>
                <h3 className="font-medium text-gray-900 mb-2">{text.value3}</h3>
                <p className="text-sm text-gray-500">{text.value3Desc}</p>
              </div>
            </div>
          </div>

          <div className="mt-24 text-center">
            <h2 className="text-2xl font-light text-gray-900 mb-4">{text.team}</h2>
            <p className="text-gray-500 mb-4">hello@minimal.com</p>
            <p className="text-gray-500">+86 123 4567 8900</p>
          </div>
        </div>
      </main>

      <Footer lng={lng} />
    </div>
  )
}
