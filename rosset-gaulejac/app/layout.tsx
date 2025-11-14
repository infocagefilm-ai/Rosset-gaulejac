import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Rosset Gaulejac – Joaillier créateur à Paris',
    template: '%s – Rosset Gaulejac',
  },
  description: 'Joaillier créateur à Saint-Germain-des-Prés, Paris. Créations sur-mesure, bagues de fiançailles et bijoux uniques réalisés dans notre atelier.',
  keywords: ['joaillier', 'bijoutier', 'Paris', 'Saint-Germain-des-Prés', 'sur-mesure', 'fiançailles', 'bagues'],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Rosset Gaulejac',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-white text-gray-900">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

