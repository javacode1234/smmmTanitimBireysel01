'use client'

import { useState } from 'react'

export default function SubscribeSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error')
      return
    }
    setStatus('success')
  }

  return (
    <section id="abone-ol" className="section bg-lime-50">
      <div className="container">
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Bültenimize Abone Olun</h2>
          <p className="text-gray-600">Güncellemeleri ve faydalı ipuçlarını e-posta ile alın.</p>
        </div>

        <form onSubmit={submit} className="max-w-xl mx-auto flex gap-3">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="E-posta adresiniz"
            className="flex-1 border border-gray-300 bg-white rounded-lg px-4 py-3"
          />
          <button className="px-5 py-3 rounded-lg bg-lime-600 text-white font-semibold hover:bg-lime-700">Abone Ol</button>
        </form>

        {status === 'success' && (
          <p className="mt-4 text-center text-green-700">Teşekkürler! Aboneliğiniz alındı.</p>
        )}
        {status === 'error' && (
          <p className="mt-4 text-center text-red-600">Lütfen geçerli bir e-posta girin.</p>
        )}
      </div>
    </section>
  )
}