'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, Briefcase, Mail, User, Settings, HelpCircle } from 'lucide-react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { ExpandableTabs } from '../ui/expandable-tabs'

const navigationLinks = [
  { name: 'Home', href: '/' },
  { name: 'Servicii', href: '/servicii' },
  { name: 'Contact', href: '/contact' }
]

const expandableTabs = [
  { title: "Home", icon: Home },
  { title: "Servicii", icon: Briefcase },
  { type: "separator" as const },
  { title: "Contact", icon: Mail },
  { title: "Profil", icon: User },
  { title: "Setări", icon: Settings },
  { title: "Ajutor", icon: HelpCircle },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/80 backdrop-blur-md border-b border-white/10' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <ExpandableTabs 
              tabs={expandableTabs}
              className="bg-background/20 border-white/20 text-white"
              activeColor="text-accent-from"
              onChange={(index) => {
                if (index !== null) {
                  const tab = expandableTabs[index];
                  if (tab.title === "Home") window.location.href = "/";
                  if (tab.title === "Servicii") window.location.href = "/servicii";
                  if (tab.title === "Contact") window.location.href = "/contact";
                }
              }}
            />
            <Button href="/contact" variant="secondary" size="sm">
              Contactează-ne
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-white hover:text-white/80 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'
              }`}></span>
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}></span>
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'
              }`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-background/95 backdrop-blur-md border-t border-white/10"
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <nav className="flex flex-col gap-4">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-inter font-500 text-white/80 hover:text-white transition-colors duration-300 py-2"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4">
                  <Button 
                    href="/contact" 
                    variant="secondary" 
                    size="sm"
                    onClick={() => setIsOpen(false)}
                    className="w-full"
                  >
                    Contactează-ne
                  </Button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}




