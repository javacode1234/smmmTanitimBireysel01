'use client'

import { useState } from 'react'

const testimonials = [
  {
    name: 'ABC Holding',
    role: 'Finans Direktörü',
    quote: 'Beyanname süreçlerimiz ciddi şekilde hızlandı ve hatalar azaldı.',
  },
  {
    name: 'XYZ Teknoloji',
    role: 'CEO',
    quote: 'Ekibin profesyonelliği ve hızlı geri dönüşleri bizi etkiledi.',
  },
  {
    name: 'MarketZ',
    role: 'Operasyon Müdürü',
    quote: 'Evrak yönetimi ve raporlama ile büyük verimlilik kazandık.',
  },
]

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0)

  const next = () => setIndex((i) => (i + 1) % testimonials.length)
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="referanslar" className="section bg-rose-50">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Referanslar</h2>
          <p className="text-gray-600">Müşterilerimizin bizim için söyledikleri.</p>
        </div>

        <div className="relative max-w-3xl mx-auto bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <button aria-label="Önceki" onClick={prev} className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white border rounded-full w-9 h-9 shadow hover:bg-gray-50">‹</button>
          <button aria-label="Sonraki" onClick={next} className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white border rounded-full w-9 h-9 shadow hover:bg-gray-50">›</button>

          <div className="text-center">
            <p className="text-lg text-gray-900 italic">“{testimonials[index].quote}”</p>
            <div className="mt-4 text-sm text-gray-700 font-medium">{testimonials[index].name}</div>
            <div className="text-xs text-gray-500">{testimonials[index].role}</div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <span key={i} className={`w-2 h-2 rounded-full ${i === index ? 'bg-rose-500' : 'bg-gray-300'}`}></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}