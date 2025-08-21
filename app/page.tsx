import { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import Testimonials from '@/components/sections/Testimonials'
import CTASection from '@/components/sections/CTASection'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'MAO — Make. Apply. Optimize.',
  description: 'Rezolvăm complexitatea prin creativitate și strategie. Design system, performanță, SEO și accesibilitate pentru proiectele tale.',
  openGraph: {
    title: 'MAO — Make. Apply. Optimize.',
    description: 'Rezolvăm complexitatea prin creativitate și strategie.',
  },
}

export default function HomePage() {
  return (
    <main id="main-content">
      <Header />
      <Hero />
      <Services />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  )
}




