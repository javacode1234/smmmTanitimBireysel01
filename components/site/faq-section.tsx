'use client'

import { useMemo, useState } from 'react'

type FAQ = { id: number; question: string; answer: string; date: string }

const allFaqs: FAQ[] = [
  { id: 1, question: 'Hangi beyannameleri hazırlıyorsunuz?', answer: 'Gelir, KDV, Muhtasar, Damga Vergisi ve daha fazlası.', date: '2025-01-02' },
  { id: 2, question: 'Evraklarımı nasıl yüklerim?', answer: 'Panel üzerinden PDF/JPG olarak yükleyebilirsiniz.', date: '2025-02-12' },
  { id: 3, question: 'Destek saatleriniz nedir?', answer: 'Hafta içi 09:00–18:00 telefon ve e-posta desteği.', date: '2025-03-05' },
]

export default function FAQSection() {
  const [selectedMonth, setSelectedMonth] = useState<string>('all')
  const [openId, setOpenId] = useState<number | null>(null)

  const months = useMemo(() => {
    const m = new Set<string>()
    allFaqs.forEach((f) => m.add(f.date.slice(0, 7)))
    return Array.from(m)
  }, [])

  const filtered = useMemo(() => {
    if (selectedMonth === 'all') return allFaqs
    return allFaqs.filter((f) => f.date.startsWith(selectedMonth))
  }, [selectedMonth])

  return (
    <section id="sss" className="section bg-amber-50">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Sıkça Sorulan Sorular</h2>
          <p className="text-gray-600">Soruları ay aya göre filtreleyin ve detayları açın.</p>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <label className="text-sm text-gray-700">Ay Filtresi:</label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="all">Tümü</option>
            {months.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div className="space-y-3">
          {filtered.map((f) => (
            <div key={f.id} className="bg-white border border-gray-200 rounded-xl">
              <button
                className="w-full text-left px-4 py-3 flex items-center justify-between"
                onClick={() => setOpenId((id) => (id === f.id ? null : f.id))}
              >
                <span className="font-medium text-gray-900">{f.question}</span>
                <span className="text-xs text-gray-500">{f.date}</span>
              </button>
              {openId === f.id && (
                <div className="px-4 pb-4 text-sm text-gray-700">
                  {f.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}