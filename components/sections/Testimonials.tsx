'use client'

import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import SectionTitle from '../ui/SectionTitle'

const testimonials = [
  {
    name: "Alexandru Popescu",
    role: "CEO, TechStart",
    text: "MAO a transformat complet viziunea noastră digitală. Performanța și designul sunt exact ce aveam nevoie pentru a scala afacerea.",
    rating: 5,
    avatar: "AP"
  },
  {
    name: "Maria Ionescu",
    role: "Founder, CreativeHub",
    text: "Echipa MAO a înțeles perfect nevoile noastre și a livrat un produs care depășește așteptările. Recomand cu încredere!",
    rating: 5,
    avatar: "MI"
  },
  {
    name: "Andrei Dumitrescu",
    role: "CTO, InnovateLab",
    text: "Codul curat, performanța excelentă și suportul continuu fac din MAO partenerul ideal pentru orice proiect digital.",
    rating: 5,
    avatar: "AD"
  },
  {
    name: "Elena Vasilescu",
    role: "Marketing Director, GrowthCo",
    text: "SEO-ul și accesibilitatea implementate de MAO ne-au adus rezultate măsurabile. Site-ul nostru rulează perfect pe toate dispozitivele.",
    rating: 5,
    avatar: "EV"
  },
  {
    name: "Cristian Munteanu",
    role: "Product Manager, ScaleUp",
    text: "Design system-ul creat de MAO ne permite să dezvoltăm rapid și consistent. Economisim timp și resurse cu fiecare feature nou.",
    rating: 5,
    avatar: "CM"
  }
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const controls = useAnimation()
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [isInView, controls])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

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
            Ce spun partenerii noștri
          </SectionTitle>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="relative"
        >
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-8"
              animate={{ x: `-${currentIndex * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.1}
              onDragEnd={(e, info) => {
                if (info.offset.x > 100 && currentIndex > 0) {
                  setCurrentIndex(currentIndex - 1)
                } else if (info.offset.x < -100 && currentIndex < testimonials.length - 1) {
                  setCurrentIndex(currentIndex + 1)
                }
              }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3"
                >
                  <div className="glass-card rounded-xl p-8 h-full">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-r from-accent-from to-accent-to rounded-full flex items-center justify-center text-white font-poppins font-700">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <h4 className="font-poppins font-600 text-white">
                          {testimonial.name}
                        </h4>
                        <p className="font-inter font-400 text-white/60 text-sm">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                    
                    <p className="font-inter font-400 text-white/80 mb-6 leading-relaxed">
                      "{testimonial.text}"
                    </p>
                    
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-gradient-to-r from-accent-from to-accent-to' 
                    : 'bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}




