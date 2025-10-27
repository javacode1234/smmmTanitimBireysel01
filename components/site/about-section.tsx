'use client'

import Image from 'next/image'

export default function AboutSection() {
  return (
    <section id="hakkimizda" className="section bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Hakkımızda
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-8"></div>
            </div>
            
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                <span className="font-semibold text-gray-900">25 yılı aşkın deneyimimiz</span> ile mali müşavirlik alanında 
                güvenilir ve profesyonel hizmet sunuyoruz. Müvekkillerimizin finansal başarısını desteklemek için 
                en güncel teknolojileri ve yasal düzenlemeleri takip ediyoruz.
              </p>
              
              <p>
                Bireysel ve kurumsal müvekkillerimize <span className="font-semibold text-blue-600">muhasebe</span>, 
                <span className="font-semibold text-blue-600"> vergi danışmanlığı</span>, 
                <span className="font-semibold text-blue-600"> mali müşavirlik</span> ve 
                <span className="font-semibold text-blue-600"> finansal planlama</span> konularında 
                kapsamlı çözümler sunmaktayız.
              </p>
              
              <p>
                Kamu kurumları ile entegre sistemlerimiz sayesinde tüm işlemlerinizi hızlı, güvenli ve 
                hatasız bir şekilde gerçekleştiriyoruz. Dijital dönüşümün öncüsü olarak, 
                müvekkillerimize zaman kazandıran modern çözümler geliştiriyoruz.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
                <div className="text-sm text-gray-600 font-medium">Yıl Deneyim</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-sm text-gray-600 font-medium">Aktif Müvekkil</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">%99</div>
                <div className="text-sm text-gray-600 font-medium">Müvekkil Memnuniyeti</div>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="relative z-10">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/smmm-logo.svg"
                  alt="SMMM Ofis"
                  width={600}
                  height={400}
                  className="w-full h-96 object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent"></div>
              </div>
            </div>
            
            {/* Background decorative elements */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-tr from-indigo-400/20 to-purple-400/20 rounded-full blur-2xl"></div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Güvenilir Hizmet</div>
                  <div className="text-sm text-gray-600">7/24 Destek</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}