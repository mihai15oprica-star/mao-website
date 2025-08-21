'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'

interface FormData {
  name: string
  email: string
  message: string
  gdpr: boolean
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
  gdpr?: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
    gdpr: false
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Numele este obligatoriu'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email-ul este obligatoriu'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email-ul nu este valid'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Mesajul este obligatoriu'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Mesajul trebuie să aibă cel puțin 10 caractere'
    }

    if (!formData.gdpr) {
      newErrors.gdpr = 'Trebuie să accepți termenii GDPR'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Here you would normally send the data to your backend
      console.log('Form data:', formData)
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '', gdpr: false })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: '#',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      href: '#',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.244c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.928-.796-1.418-1.947-1.418-3.244s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.244z"/>
        </svg>
      )
    },
    {
      name: 'Behance',
      href: '#',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.561-5.92 5.466-5.92 2.235 0 4.151 1.365 4.83 3.426l.124.497H18.86l-.065-.248c-.403-1.5-1.695-2.248-3.084-2.248-2.02 0-3.269 1.332-3.269 3.322 0 1.99 1.249 3.436 3.269 3.436 1.389 0 2.681-.748 3.084-2.248l.065-.248h3.021l-.124.497zM13.36 18.5H0V5.5h13.36v13z"/>
        </svg>
      )
    }
  ]

  return (
    <main id="main-content">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <SectionTitle centered>
              Contact
            </SectionTitle>
          </motion.div>
        </Container>
      </section>

      {/* Contact Form Section */}
      <section className="py-20">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-card rounded-xl p-8">
                <h2 className="font-poppins font-700 text-2xl text-white mb-6">
                  Trimite-ne un mesaj
                </h2>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-lg"
                  >
                    <p className="text-green-400 font-inter font-500">
                      Mulțumim! Mesajul tău a fost trimis cu succes. Te vom contacta în curând.
                    </p>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg"
                  >
                    <p className="text-red-400 font-inter font-500">
                      A apărut o eroare. Te rugăm să încerci din nou.
                    </p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block font-inter font-500 text-white mb-2">
                      Nume *
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`w-full px-4 py-3 bg-white/10 border rounded-lg font-inter font-400 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent-from transition-all duration-300 ${
                        errors.name ? 'border-red-500' : 'border-white/20 focus:border-accent-from'
                      }`}
                      placeholder="Numele tău complet"
                    />
                    {errors.name && (
                      <p className="mt-1 text-red-400 text-sm font-inter font-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block font-inter font-500 text-white mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full px-4 py-3 bg-white/10 border rounded-lg font-inter font-400 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent-from transition-all duration-300 ${
                        errors.email ? 'border-red-500' : 'border-white/20 focus:border-accent-from'
                      }`}
                      placeholder="hello@mao.agency"
                    />
                    {errors.email && (
                      <p className="mt-1 text-red-400 text-sm font-inter font-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block font-inter font-500 text-white mb-2">
                      Mesaj *
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className={`w-full px-4 py-3 bg-white/10 border rounded-lg font-inter font-400 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent-from transition-all duration-300 resize-none ${
                        errors.message ? 'border-red-500' : 'border-white/20 focus:border-accent-from'
                      }`}
                      placeholder="Spune-ne despre proiectul tău..."
                    />
                    {errors.message && (
                      <p className="mt-1 text-red-400 text-sm font-inter font-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* GDPR Checkbox */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.gdpr}
                        onChange={(e) => handleInputChange('gdpr', e.target.checked)}
                        className="mt-1 w-4 h-4 text-accent-from bg-white/10 border-white/20 rounded focus:ring-accent-from focus:ring-2"
                      />
                      <span className="font-inter font-400 text-white/80 text-sm">
                        Sunt de acord cu procesarea datelor mele personale conform{' '}
                        <a href="#" className="text-accent-from hover:underline">
                          Politicii de Confidențialitate
                        </a>
                        . *
                      </span>
                    </label>
                    {errors.gdpr && (
                      <p className="mt-1 text-red-400 text-sm font-inter font-400">
                        {errors.gdpr}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full"
                    size="lg"
                  >
                    {isSubmitting ? 'Se trimite...' : 'Trimite mesajul'}
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h3 className="font-poppins font-700 text-2xl text-white mb-6">
                  Informații de contact
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-accent-from to-accent-to rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-poppins font-600 text-white mb-1">Email</h4>
                      <a href="mailto:hello@mao.agency" className="font-inter font-400 text-white/80 hover:text-accent-from transition-colors duration-300">
                        hello@mao.agency
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-accent-from to-accent-to rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-poppins font-600 text-white mb-1">Program</h4>
                      <p className="font-inter font-400 text-white/80">
                        Luni - Vineri: 9:00 - 18:00<br />
                        Weekend: În funcție de proiecte
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-accent-from to-accent-to rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-poppins font-600 text-white mb-1">Social Media</h4>
                      <div className="flex gap-4">
                        {socialLinks.map((social) => (
                          <a
                            key={social.name}
                            href={social.href}
                            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white/60 hover:text-white transition-all duration-300"
                            aria-label={social.name}
                          >
                            {social.icon}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-xl p-8">
                <h4 className="font-poppins font-600 text-xl text-white mb-4">
                  Răspuns rapid
                </h4>
                <p className="font-inter font-400 text-white/80 mb-4">
                  Răspundem în maxim 24 de ore în zilele lucrătoare. Pentru proiecte urgente, contactează-ne direct pe email.
                </p>
                <div className="flex items-center gap-2 text-accent-from">
                  <div className="w-2 h-2 bg-accent-from rounded-full animate-pulse"></div>
                  <span className="font-inter font-500 text-sm">Disponibili pentru proiecte noi</span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  )
}




