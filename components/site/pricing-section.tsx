'use client'

export default function PricingSection() {
  const plans = [
    { name: 'Başlangıç', price: '₺499/ay', features: ['Temel beyannameler', 'Evrak yükleme', 'E-posta desteği'], popular: false },
    { name: 'Profesyonel', price: '₺999/ay', features: ['Tüm beyannameler', 'Öncelikli destek', 'Raporlama modülü'], popular: true },
    { name: 'Kurumsal', price: 'İletişime geçin', features: ['Özel entegrasyonlar', 'Danışmanlık', 'Ekip erişimi'], popular: false },
  ]

  return (
    <section id="fiyatlar" className="section bg-fuchsia-50">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Fiyatlar</h2>
          <p className="text-gray-600">İhtiyacınıza uygun paketler.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div key={p.name} className={`p-6 rounded-2xl border bg-white shadow-sm hover:shadow-lg transition-all ${p.popular ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'}`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{p.name}</h3>
                {p.popular && <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">Popüler</span>}
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-4">{p.price}</div>
              <ul className="space-y-2 text-sm text-gray-700">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span>{f}</li>
                ))}
              </ul>
              <button className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">Seç</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}