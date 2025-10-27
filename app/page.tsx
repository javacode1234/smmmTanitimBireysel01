import Link from "next/link"
import Image from "next/image"
import Navbar from "@/components/site/navbar"
import ClientsCarousel from '@/components/site/clients-carousel'
import AboutSection from '@/components/site/about-section'
import ServicesSection from '@/components/site/services-section'
import WorkProcessSection from '@/components/site/workprocess-section'
import PortfolioSection from '@/components/site/portfolio-section'
import TeamSection from '@/components/site/team-section'
import PricingSection from '@/components/site/pricing-section'
import TestimonialsSection from '@/components/site/testimonials-section'
import FAQSection from '@/components/site/faq-section'
import SubscribeSection from '@/components/site/subscribe-section'
import ContactSection from '@/components/site/contact-section'
import FooterSection from '@/components/site/footer-section'

export default function Home() {
  return (
    <main>
      <Navbar />
      
      {/* HERO */}
      <section className="bg-hero min-h-screen flex items-center">
        <div className="container mx-auto px-4 main-offset">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900">
                Profesyonel 
                <span className="text-blue-600"> SMMM </span>
                Hizmetleri
              </h1>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Mali müşavirlik hizmetlerinde güvenilir çözüm ortağınız. 
                Beyannameler, evrak takibi ve finansal danışmanlık hizmetleri.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link 
                  href="#hizmetler" 
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-md text-sm md:text-base font-semibold hover:bg-blue-700 transition-colors text-center"
                >
                  Hizmetlerimizi Keşfedin
                </Link>
                <Link 
                  href="#iletisim" 
                  className="border-2 border-blue-600 text-blue-600 px-5 py-2.5 rounded-md text-sm md:text-base font-semibold hover:bg-blue-50 transition-colors text-center"
                >
                  İletişime Geçin
                </Link>
              </div>
            </div>
            <div className="relative h-[400px] md:h-[500px]">
              <div className="absolute inset-0 animate-pulse">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-indigo-400/10 rounded-full blur-3xl animate-pulse"></div>
              </div>
              <Image 
                src="/globe.svg" 
                alt="SMMM Hizmetleri" 
                fill 
                priority 
                className="object-contain animate-float relative z-10" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <ClientsCarousel />

      {/* About Section */}
      <AboutSection />

      {/* Services Section */}
      <ServicesSection />

      {/* WorkProcess Section */}
      <WorkProcessSection />

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* Team Section */}
      <TeamSection />

      {/* Pricing Section */}
      <PricingSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Subscribe Section */}
      <SubscribeSection />

      {/* Contact Section */}
      <ContactSection />







      {/* Footer */}
      <FooterSection />
    </main>
  )
}