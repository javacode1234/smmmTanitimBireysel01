'use client'

import { useState } from 'react'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSent(true)
  }

  return (
    <section id="iletisim" className="section bg-cyan-50">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">İletişim</h2>
          <p className="text-gray-600">Sorularınız için bize ulaşın.</p>
        </div>

        {/* Üst kısım: solda iletişim bilgileri, sağda form */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Sol: İletişim Bilgileri */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">İletişim Bilgilerimiz</h3>
            <ul className="space-y-3 text-gray-700 text-sm">
              <li>
                <div className="font-medium text-gray-900">Adres</div>
                <div>İstanbul, Türkiye</div>
              </li>
              <li>
                <div className="font-medium text-gray-900">Telefon</div>
                <div>+90 555 555 55 55</div>
              </li>
              <li>
                <div className="font-medium text-gray-900">E-posta</div>
                <div>info@smmm.com</div>
              </li>
              <li>
                <div className="font-medium text-gray-900">Çalışma Saatleri</div>
                <div>Hafta içi 09:00–18:00</div>
              </li>
            </ul>
          </div>

          {/* Sağ: Form */}
          <form onSubmit={submit} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-700">Ad Soyad</label>
                <input name="name" value={form.name} onChange={onChange} className="mt-1 w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="text-sm text-gray-700">E-posta</label>
                <input name="email" type="email" value={form.email} onChange={onChange} className="mt-1 w-full border rounded-lg px-3 py-2" />
              </div>
            </div>
            <div className="mt-4">
              <label className="text-sm text-gray-700">Mesaj</label>
              <textarea name="message" value={form.message} onChange={onChange} rows={5} className="mt-1 w-full border rounded-lg px-3 py-2" />
            </div>
            <button className="mt-5 w-full bg-cyan-600 text-white py-2 rounded-lg font-semibold hover:bg-cyan-700">Gönder</button>
            {sent && <p className="mt-3 text-center text-green-700">Mesajınız alındı, teşekkürler!</p>}
          </form>
        </div>

        {/* Alt kısım: Harita */}
        <div className="mt-8">
          <div className="relative w-full h-[320px] rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
            <iframe
              title="Harita"
              src="https://maps.google.com/maps?q=istanbul&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}