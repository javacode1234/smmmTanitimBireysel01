'use client'

export default function FooterSection() {
  return (
    <footer id="footer" className="section bg-gray-900 text-gray-200">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold text-white mb-2">SMMM</h3>
            <p className="text-sm text-gray-400">Muhasebe ve mali müşavirlik hizmetlerinde güvenilir çözüm ortağınız.</p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">Menü</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-300">
              <li><a href="#hakkimizda" className="hover:text-white">Hakkımızda</a></li>
              <li><a href="#hizmetler" className="hover:text-white">Hizmetler</a></li>
              <li><a href="#surec" className="hover:text-white">Süreç</a></li>
              <li><a href="#portfoy" className="hover:text-white">Portföy</a></li>
              <li><a href="#ekibimiz" className="hover:text-white">Ekibimiz</a></li>
              <li><a href="#fiyatlar" className="hover:text-white">Fiyatlar</a></li>
              <li><a href="#referanslar" className="hover:text-white">Referanslar</a></li>
              <li><a href="#sss" className="hover:text-white">SSS</a></li>
              <li><a href="#abone-ol" className="hover:text-white">Abone Ol</a></li>
              <li><a href="#iletisim" className="hover:text-white">İletişim</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">İletişim</h3>
            <p className="text-sm text-gray-400">smmm.muammer.uzun@gmail.com • +90 538 332 63 34</p>
            <div className="mt-3 flex items-center gap-3">
              <a aria-label="LinkedIn" href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0V8zm7.5 0H12v2.2h.1c.6-1.1 2-2.2 4.1-2.2 4.4 0 5.2 2.9 5.2 6.7V24h-5v-7.4c0-1.8 0-4-2.5-4s-2.9 2-2.9 3.9V24h-5V8z"/></svg>
              </a>
              <a aria-label="X" href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1H22L14.6 10.3L23.3 23H16.7L11.3 15.3L5.1 23H1.9L9.8 13.2L1.5 1H8.3L13.3 8.2L18.9 1Z"/></svg>
              </a>
              <a aria-label="Instagram" href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2C4.2 2 2 4.2 2 7V17C2 19.8 4.2 22 7 22H17C19.8 22 22 19.8 22 17V7C22 4.2 19.8 2 17 2H7ZM12 7C9.2 7 7 9.2 7 12C7 14.8 9.2 17 12 17C14.8 17 17 14.8 17 12C17 9.2 14.8 7 12 7ZM18 5.5C18.8 5.5 19.5 6.2 19.5 7C19.5 7.8 18.8 8.5 18 8.5C17.2 8.5 16.5 7.8 16.5 7C16.5 6.2 17.2 5.5 18 5.5Z"/></svg>
              </a>
              <a aria-label="Facebook" href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12C22 6.48 17.52 2 12 2S2 6.48 2 12C2 17 5.66 21.13 10.44 21.88V14.9H7.9V12H10.44V9.8C10.44 7.29 11.92 5.91 14.21 5.91C15.31 5.91 16.46 6.1 16.46 6.1V8.58H15.19C13.94 8.58 13.56 9.36 13.56 10.15V12H16.34L15.9 14.9H13.56V21.88C18.34 21.13 22 17 22 12Z"/></svg>
              </a>
              <a aria-label="GitHub" href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.26C2 16.79 4.87 20.53 8.84 21.96C9.34 22.05 9.52 21.74 9.52 21.48C9.52 21.25 9.51 20.53 9.51 19.67C7.06 20.21 6.62 18.49 6.62 18.49C6.17 17.33 5.5 17.02 5.5 17.02C4.56 16.39 5.57 16.41 5.57 16.41C6.61 16.49 7.15 17.58 7.15 17.58C8.08 19.21 9.59 18.73 10.22 18.47C10.31 17.77 10.58 17.31 10.87 17.05C8.88 16.78 6.77 15.98 6.77 12.38C6.77 11.29 7.16 10.41 7.78 9.74C7.68 9.48 7.34 8.4 7.86 7.04C7.86 7.04 8.72 6.76 9.52 7.71C10.32 6.96 11.24 6.82 12.16 6.82C13.08 6.82 14 6.96 14.8 7.71C15.6 6.76 16.46 7.04 16.46 7.04C16.98 8.4 16.64 9.48 16.54 9.74C17.16 10.41 17.55 11.29 17.55 12.38C17.55 15.99 15.44 16.77 13.45 17.04C13.82 17.37 14.14 18 14.14 19.01C14.14 20.53 14.13 21.22 14.13 21.48C14.13 21.74 14.31 22.06 14.82 21.96C18.79 20.53 21.66 16.79 21.66 12.26C21.66 6.58 17.18 2 12 2Z"/></svg>
              </a>
            </div>
            <p className="text-sm text-gray-400">© 2025 SMMM Muammer Uzun. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}