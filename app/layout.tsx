import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MAO — Make. Apply. Optimize.',
  description: 'Rezolvăm complexitatea prin creativitate și strategie. Design system, performanță, SEO și accesibilitate pentru proiectele tale.',
  keywords: 'design system, UI kit, performanță, SEO, accesibilitate, branding, Next.js, React, TypeScript',
  authors: [{ name: 'MAO Agency' }],
  creator: 'MAO Agency',
  publisher: 'MAO Agency',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://mao.agency'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MAO — Make. Apply. Optimize.',
    description: 'Rezolvăm complexitatea prin creativitate și strategie.',
    url: 'https://mao.agency',
    siteName: 'MAO Agency',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MAO — Make. Apply. Optimize.',
      },
    ],
    locale: 'ro_RO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MAO — Make. Apply. Optimize.',
    description: 'Rezolvăm complexitatea prin creativitate și strategie.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} bg-background text-text antialiased`}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-accent-from text-white px-4 py-2 rounded-md z-50">
          Sari la conținutul principal
        </a>
        {children}
      </body>
    </html>
  )
}

