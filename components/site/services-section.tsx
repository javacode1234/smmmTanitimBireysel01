'use client'

import Image from 'next/image'

export default function ServicesSection() {
  return (
    <section id="hizmetler" className="section bg-slate-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Hizmetlerimiz</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Muhasebe, vergi ve danışmanlık alanlarında uçtan uca çözümler sunuyoruz.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Muhasebe ve Finans', desc: 'Defter tutma, mali tablolar ve nakit akış yönetimi.', icon: '/file.svg' },
            { title: 'Vergi Danışmanlığı', desc: 'Beyannameler, vergi planlaması ve mevzuat uyumu.', icon: '/globe.svg' },
            { title: 'Beyannameler ve Bildirimler', desc: 'Dönem bazlı beyan süreçleri ve hatırlatmalar.', icon: '/window.svg' },
            { title: 'Denetim ve Raporlama', desc: 'İç denetim, risk analizi ve özel raporlar.', icon: '/next.svg' },
            { title: 'Şirket Kuruluş ve Tescil', desc: 'Kuruluş işlemleri, tescil ve sicil yönetimi.', icon: '/file.svg' },
            { title: 'Dijital Dönüşüm', desc: 'e-Fatura, e-Defter ve entegrasyon hizmetleri.', icon: '/globe.svg' },
          ].map((s) => (
            <div key={s.title} className="relative p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md">
                  <Image src={s.icon} alt="icon" width={28} height={28} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{s.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}