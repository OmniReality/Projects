import './globals.css'
import StructuredData from '@/components/seo/StructuredData'
import Navigation from '@/components/ui/Navigation'
import Footer from '@/components/ui/Footer'

export const metadata = {
  title: 'Digital Garden | Massage × Biohacking × AI',
  description: 'Where ancient bodywork meets future technology. A digital garden cultivating wellness through the lens of biohacking and AI.',
  openGraph: {
    title: 'Digital Garden of a Cyber Wellness Practitioner',
    description: 'Therapeutic massage meets biohacking in this unique digital space',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body className="min-h-screen bg-gradient-to-br from-emerald-deep via-sage-900 to-black text-sage-100">
        <div className="fixed inset-0 bg-cyber-mesh pointer-events-none opacity-30" />
        <Navigation />
        <main className="relative z-10 pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
