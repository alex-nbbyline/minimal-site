'use client'

import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Send } from 'lucide-react'

export default function ContactPage() {
  const [lng, setLng] = useState('zh')
  const [submitted, setSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const contactText = {
    zh: {
      title: '联系我们',
      subtitle: '有任何问题或建议？我们很乐意听取您的意见。',
      name: '姓名',
      email: '邮箱',
      subject: '主题',
      message: '留言',
      send: '发送',
      success: '感谢您的留言，我们会尽快回复！',
      contact: '联系方式',
      email: '邮箱',
      phone: '电话',
      address: '地址',
    },
    en: {
      title: 'Contact Us',
      subtitle: 'Have questions or suggestions? We would love to hear from you.',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      send: 'Send',
      success: 'Thank you for your message, we will get back to you soon!',
      contact: 'Contact Info',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
    },
  }

  const text = contactText[lng as 'zh' | 'en'] || contactText.zh

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentLng={lng} onLanguageChange={setLng} />

      <main className="pt-32 px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">{text.title}</h1>
            <p className="text-lg text-gray-500">{text.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <p className="text-gray-900">{text.success}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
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
                    type="text"
                    name="subject"
                    placeholder={text.subject}
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                  <textarea
                    name="message"
                    placeholder={text.message}
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 bg-gray-900 text-white py-3 rounded-md hover:bg-gray-800 transition-colors"
                  >
                    <Send size={18} />
                    <span>{text.send}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">{text.contact}</h2>
                <div className="space-y-4 text-gray-600">
                  <div>
                    <p className="text-sm text-gray-500">{text.email}</p>
                    <p className="text-gray-900">hello@minimal.com</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{text.phone}</p>
                    <p className="text-gray-900">+86 123 4567 8900</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{text.address}</p>
                    <p className="text-gray-900">
                      {lng === 'zh' ? '北京市朝阳区建国路 88 号' : '88 Jianguo Road, Chaoyang District, Beijing'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-medium text-gray-900 mb-2">
                  {lng === 'zh' ? '工作时间' : 'Business Hours'}
                </h3>
                <p className="text-gray-600">
                  {lng === 'zh'
                    ? '周一至周五：9:00 - 18:00'
                    : 'Monday - Friday: 9:00 AM - 6:00 PM'}
                </p>
                <p className="text-gray-600">
                  {lng === 'zh' ? '周末：10:00 - 16:00' : 'Weekend: 10:00 AM - 4:00 PM'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer lng={lng} />
    </div>
  )
}
