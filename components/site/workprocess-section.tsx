'use client'

export default function WorkProcessSection() {
  const steps = [
    { title: 'İhtiyaç Analizi', desc: 'Müvekkil ihtiyaçlarını dinler, hedefleri ve kapsamı belirleriz.' },
    { title: 'Planlama', desc: 'Uygun hizmet paketini oluşturur, takvim ve sorumlulukları netleştiririz.' },
    { title: 'Uygulama', desc: 'Beyan, evrak ve entegrasyon süreçlerini yönetir, ilerlemeyi raporlarız.' },
    { title: 'Kontrol ve İyileştirme', desc: 'Sonuçları değerlendirir, düzenli olarak süreçleri optimize ederiz.' },
  ]

  return (
    <section id="surec" className="section bg-indigo-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Çalışma Sürecimiz</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Şeffaf, ölçülebilir ve sürekli geliştirilen bir işleyiş.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.title} className="relative p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center shadow-md">{i + 1}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}