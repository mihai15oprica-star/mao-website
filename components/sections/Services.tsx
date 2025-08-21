'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Card from '../ui/Card'
import CheckItem from '../ui/CheckItem'
import SectionTitle from '../ui/SectionTitle'

const services = [
  {
    title: "Design system & UI kit",
    description: "Structură coerentă și scalabilă pentru pagini, componente și stări.",
    items: [
      "Tipografie și grid consistente",
      "Componente reutilizabile",
      "Documentație simplă"
    ]
  },
  {
    title: "Responsive by default",
    description: "Experiență fluidă pe mobil, tabletă și desktop, fără compromisuri.",
    items: [
      "Layout fluid",
      "Imagini optimizate",
      "Gesturi & interacțiuni mobile-friendly"
    ]
  },
  {
    title: "Performanță & Core Web Vitals",
    description: "Încărcare rapidă și scoruri Lighthouse excelente pentru SEO.",
    items: [
      "Lazy loading",
      "Pachet mic",
      "Fonturi & imagini optimizate"
    ]
  },
  {
    title: "SEO tehnic inclus",
    description: "Arhitectură, meta, schema și URL-uri curate pentru indexare corectă.",
    items: [
      "Titluri & meta dinamice",
      "Schema JSON-LD",
      "Legături interne curate"
    ]
  },
  {
    title: "Accesibilitate (a11y)",
    description: "Respectăm standardele WCAG pentru un produs incluziv.",
    items: [
      "Contrast corect",
      "Navigare din tastatură",
      "ARIA corectă"
    ]
  },
  {
    title: "Branding coerent",
    description: "Paletă, tipografie și vizualuri aliniate brandului tău.",
    items: [
      "Light/dark themes",
      "Stări hover/press",
      "Micro-interacțiuni"
    ]
  }
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section ref={ref} className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <SectionTitle centered>
            Ce oferim
          </SectionTitle>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full flex flex-col">
                <div className="flex-1">
                  <h3 className="font-poppins font-700 text-xl text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="font-inter font-400 text-white/80 mb-6">
                    {service.description}
                  </p>
                  <div className="space-y-3">
                    {service.items.map((item, itemIndex) => (
                      <CheckItem key={itemIndex}>
                        {item}
                      </CheckItem>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}




