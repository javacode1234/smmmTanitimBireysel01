'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-blue-900/50 backdrop-blur-sm shadow-lg' : 'bg-blue-900/50 backdrop-blur-sm'
    }`}>
      <div className="w-full px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center space-x-2">
            <Image 
              src="/smmm-logo.svg" 
              alt="SMMM Logo" 
              width={32} 
              height={32}
              className="w-8 h-8"
            />
            <span className="text-lg font-semibold text-white">
              SMMM Hizmetleri
            </span>
          </Link>

          {/* Navigation Links - Right Aligned */}
          <div className="hidden md:flex items-center space-x-6 ml-auto">
            {[
              { href: '#hakkimizda', label: 'Hakkımızda' },
              { href: '#hizmetler', label: 'Hizmetler' },
              { href: '#surec', label: 'Süreç' },
              { href: '#portfolyo', label: 'Portföy' },
              { href: '#ekibimiz', label: 'Ekibimiz' },
              { href: '#fiyatlar', label: 'Fiyatlar' },
              { href: '#referanslar', label: 'Referanslar' },
              { href: '#sss', label: 'SSS' },
              { href: '#abone-ol', label: 'Abone Ol' },
              { href: '#iletisim', label: 'İletişim' },
              { href: '#footer', label: 'Footer' },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="text-white text-sm font-medium hover:text-blue-200 transition-all duration-300 relative group">
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-200 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            
            {/* Tek Giriş butonu */}
            <Link 
              href="/login" 
              className="bg-white/20 text-white px-3 py-1.5 rounded-md hover:bg-white/30 transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm"
            >
              Giriş
            </Link>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden text-white" onClick={() => setIsMobileOpen(v => !v)} aria-label="Menüyü Aç/Kapat">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {isMobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200">
          {/* Giriş butonu */}
          <div className="px-6 py-3 border-b">
            <Link href="/login" className="block w-full bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold text-center hover:bg-blue-700" onClick={() => setIsMobileOpen(false)}>
              Giriş
            </Link>
          </div>
          <div className="px-6 py-3 grid grid-cols-2 gap-3">
            {[
              { href: '#hakkimizda', label: 'Hakkımızda' },
              { href: '#hizmetler', label: 'Hizmetler' },
              { href: '#surec', label: 'Süreç' },
              { href: '#portfolyo', label: 'Portföy' },
              { href: '#ekibimiz', label: 'Ekibimiz' },
              { href: '#fiyatlar', label: 'Fiyatlar' },
              { href: '#referanslar', label: 'Referanslar' },
              { href: '#sss', label: 'SSS' },
              { href: '#abone-ol', label: 'Abone Ol' },
              { href: '#iletisim', label: 'İletişim' },
              { href: '#footer', label: 'Footer' },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="text-gray-800 text-sm font-medium hover:text-blue-700" onClick={() => setIsMobileOpen(false)}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}