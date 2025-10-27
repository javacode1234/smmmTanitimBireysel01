'use client'

import { useState } from 'react'
import Image from 'next/image'

const projects = [
  { name: 'Fintek A.Ş.', category: 'Finans', logo: '/globe.svg' },
  { name: 'DataCloud Ltd.', category: 'Teknoloji', logo: '/globe.svg' },
  { name: 'MarketPlus', category: 'Perakende', logo: '/globe.svg' },
  { name: 'AuditPro', category: 'Finans', logo: '/globe.svg' },
  { name: 'SmartBiz', category: 'Teknoloji', logo: '/globe.svg' },
  { name: 'ShopNow', category: 'Perakende', logo: '/globe.svg' },
]

const categories = ['Tümü', 'Finans', 'Teknoloji', 'Perakende']

export default function PortfolioSection() {
  const [active, setActive] = useState('Tümü')
  const filtered = active === 'Tümü' ? projects : projects.filter(p => p.category === active)

  return (
    <section id="portfolyo" className="section bg-blue-50">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Portföy</h2>
          <p className="text-gray-600">Seçilen şirketlerden kategorik bir görünüm.</p>
        </div>

        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                active === c ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div key={p.name} className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md">
                  <Image src={p.logo} alt="logo" width={28} height={28} />
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-900">{p.name}</div>
                  <div className="text-xs text-gray-600">{p.category}</div>
                </div>
              </div>
              <p className="text-sm text-gray-600">Kategoride öne çıkan, süreçlerimizle entegre çalışan örnek şirket.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}