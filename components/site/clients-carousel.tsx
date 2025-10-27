'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

const clients = [
  {
    name: 'GİB',
    fullName: 'Gelir İdaresi Başkanlığı',
    icon: '/clients/gib.svg',
    url: 'https://www.gib.gov.tr'
  },
  {
    name: 'SGK',
    fullName: 'Sosyal Güvenlik Kurumu',
    icon: '/clients/sgk.svg',
    url: 'https://www.sgk.gov.tr'
  },
  {
    name: 'Ticaret',
    fullName: 'Ticaret Bakanlığı',
    icon: '/clients/ticaret.svg',
    url: 'https://www.ticaret.gov.tr'
  },
  {
    name: 'e-Devlet',
    fullName: 'e-Devlet Kapısı',
    icon: '/clients/edevlet.svg',
    url: 'https://www.turkiye.gov.tr'
  },
  {
    name: 'KOSGEB',
    fullName: 'Küçük ve Orta Ölçekli İşletmeleri Geliştirme ve Destekleme İdaresi Başkanlığı',
    icon: '/clients/kosgeb.svg',
    url: 'https://www.kosgeb.gov.tr'
  },
  {
    name: 'TÜİK',
    fullName: 'Türkiye İstatistik Kurumu',
    icon: '/globe.svg',
    url: 'https://www.tuik.gov.tr'
  },
  {
    name: 'İŞKUR',
    fullName: 'Türkiye İş Kurumu',
    icon: '/globe.svg',
    url: 'https://www.iskur.gov.tr'
  },
  {
    name: 'BTK',
    fullName: 'Bilgi Teknolojileri ve İletişim Kurumu',
    icon: '/globe.svg',
    url: 'https://www.btk.gov.tr'
  },
  {
    name: 'KİK',
    fullName: 'Kamu İhale Kurumu',
    icon: '/globe.svg',
    url: 'https://www.kik.gov.tr'
  },
  {
    name: 'MERSİS',
    fullName: 'Merkezi Sicil Kayıt Sistemi',
    icon: '/globe.svg',
    url: 'https://www.ticaret.gov.tr'
  }
]

export default function ClientsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % clients.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % clients.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + clients.length) % clients.length)
  }

  return (
    <section className="section bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Kamu Kurumları
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Entegre olduğumuz kamu kurumları ve platformlar ile kesintisiz hizmet sunuyoruz
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none z-10">
            <button
              onClick={prevSlide}
              className="pointer-events-auto -ml-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-gray-700 hover:text-blue-600 hover:bg-white group"
            >
              <svg className="w-5 h-5 transform group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="pointer-events-auto -mr-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-gray-700 hover:text-blue-600 hover:bg-white group"
            >
              <svg className="w-5 h-5 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Cards Container */}
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 20}%)` }}
            >
              {clients.map((client, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-1/5 px-3 h-56"
                >
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group h-full"
                  >
                    <div className="relative h-full p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-blue-200/50 hover:-translate-y-2 hover:bg-white/95">
                      {/* Gradient overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      <div className="relative flex flex-col items-center text-center h-full justify-between">
                        {/* Icon container with glow effect */}
                        <div className="relative w-16 h-16 flex items-center justify-center">
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-xl blur-sm group-hover:blur-md transition-all duration-500"></div>
                          <div className="relative w-14 h-14 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-all duration-300 flex items-center justify-center">
                            <Image
                              src={client.icon}
                              alt={client.name}
                              width={32}
                              height={32}
                              className="object-contain group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                        </div>
                        
                        {/* Text content */}
                        <div>
                          <h3 className="font-bold text-gray-900 mb-1 text-lg group-hover:text-blue-600 transition-colors duration-300">
                            {client.name}
                          </h3>
                          <p
                            className="text-sm text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300 overflow-hidden"
                            style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}
                          >
                            {client.fullName}
                          </p>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {clients.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-blue-600 w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}