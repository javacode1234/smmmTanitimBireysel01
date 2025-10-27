'use client'

import Image from 'next/image'

type Member = {
  name: string
  role: string
  bio: string
  image: string
  socials: { type: 'linkedin' | 'twitter' | 'github', url: string }[]
}

const team: Member[] = [
  {
    name: 'Ayşe Yılmaz',
    role: 'Vergi Danışmanı',
    bio: 'Vergi planlaması ve mevzuat uyumunda 10+ yıl deneyim.',
    image: '/avatars/avatar1.svg',
    socials: [
      { type: 'linkedin', url: '#' },
      { type: 'twitter', url: '#' },
      { type: 'github', url: '#' },
    ],
  },
  {
    name: 'Mehmet Demir',
    role: 'Muhasebe Uzmanı',
    bio: 'Finansal raporlama ve nakit akışı yönetiminde uzman.',
    image: '/avatars/avatar2.svg',
    socials: [
      { type: 'linkedin', url: '#' },
      { type: 'twitter', url: '#' },
      { type: 'github', url: '#' },
    ],
  },
  {
    name: 'Elif Kaya',
    role: 'Denetim ve Risk',
    bio: 'İç denetim ve risk analiz süreçlerinde etkin.',
    image: '/avatars/avatar3.svg',
    socials: [
      { type: 'linkedin', url: '#' },
      { type: 'twitter', url: '#' },
      { type: 'github', url: '#' },
    ],
  },
  {
    name: 'Can Acar',
    role: 'Dijital Dönüşüm',
    bio: 'e-Fatura, e-Defter ve entegrasyonlarda tecrübeli.',
    image: '/avatars/avatar1.svg',
    socials: [
      { type: 'linkedin', url: '#' },
      { type: 'twitter', url: '#' },
      { type: 'github', url: '#' },
    ],
  },
]

export default function TeamSection() {
  return (
    <section id="ekibimiz" className="section bg-teal-50">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ekibimiz</h2>
          <p className="text-gray-600">Uzman ekibimizle güvenilir ve profesyonel hizmet.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {team.map((m) => (
            <div key={m.name} className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
              <div className="flex items-start gap-5">
                {/* Avatar */}
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 rounded-full ring-2 ring-blue-200/70"></div>
                  <Image src={m.image} alt={m.name} width={80} height={80} className="rounded-full object-cover" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-semibold text-gray-900">{m.name}</div>
                      <div className="text-sm text-blue-600 font-medium">{m.role}</div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{m.bio}</p>

                  {/* Socials */}
                  <div className="flex items-center gap-3 mt-4">
                    {m.socials.map((s) => (
                      <a key={s.type} href={s.url} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-blue-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-blue-600 transition">
                        {s.type === 'linkedin' && (
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.1c.5-.9 1.7-2.1 3.6-2.1 3.8 0 4.5 2.5 4.5 5.8V24h-4v-6.6c0-1.6 0-3.6-2.2-3.6-2.2 0-2.6 1.7-2.6 3.5V24h-4V8.5z"/></svg>
                        )}
                        {s.type === 'twitter' && (
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0016 3c-2.5 0-4.5 2-4.5 4.5 0 .35.04.7.12 1.03C7.69 8.36 4.07 6.7 1.64 3.95a4.52 4.52 0 00-.61 2.27c0 1.57.8 2.95 2.02 3.76A4.48 4.48 0 01.9 9.5v.06c0 2.2 1.57 4.03 3.65 4.45-.38.1-.78.15-1.19.15-.29 0-.57-.03-.84-.08.57 1.79 2.22 3.09 4.17 3.13A9 9 0 010 19.54a12.73 12.73 0 006.88 2.02c8.26 0 12.79-6.85 12.79-12.79 0-.19 0-.39-.01-.58A9.15 9.15 0 0023 5.5z"/></svg>
                        )}
                        {s.type === 'github' && (
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.64.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.93 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.28.1-2.67 0 0 .84-.27 2.75 1.02a9.54 9.54 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.39.2 2.42.1 2.67.64.7 1.03 1.6 1.03 2.69 0 3.83-2.34 4.68-4.57 4.93.36.31.68.93.68 1.88l-.01 2.79c0 .26.18.58.69.48A10 10 0 0012 2z"/></svg>
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}