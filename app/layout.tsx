import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Inter, Sora } from 'next/font/google'
import './globals.css'

const sora = Sora({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sora', display: 'swap' })
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: 'Arcvel AI Solutions | AI Software Development Company',
  description: 'Arcvel is an AI software development company helping ambitious companies design, build, automate, and scale high-performance digital products.',
  metadataBase: new URL('https://arcvel.ai'),
  alternates: { canonical: 'https://arcvel.ai' },
  openGraph: { title: 'Arcvel AI Solutions | AI Software Development Company', description: 'Senior engineering for AI automation, software, mobile, and cloud DevOps.', type: 'website', url: 'https://arcvel.ai', siteName: 'Arcvel AI Solutions' },
  twitter: { card: 'summary_large_image', title: 'Arcvel AI Solutions | AI Software Development Company', description: 'Senior engineering for AI automation, software, mobile, and cloud DevOps.' },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-dark-32x32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/apple-icon.png',
  },
  generator: 'Arcvel AI Solutions',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#080B10',
  userScalable: true,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://arcvel.ai/#organization',
      name: 'Arcvel AI Solutions',
      url: 'https://arcvel.ai',
      logo: 'https://arcvel.ai/icon.svg',
      description: 'Arcvel helps ambitious companies design, build, automate, and scale high-performance digital products with senior software engineering, AI automation, mobile, and cloud DevOps expertise.',
      email: 'hello@arcvel.ai',
      sameAs: [],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://arcvel.ai/#website',
      url: 'https://arcvel.ai',
      name: 'Arcvel AI Solutions',
      publisher: { '@id': 'https://arcvel.ai/#organization' },
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://arcvel.ai/#service',
      name: 'Arcvel AI Solutions',
      image: 'https://arcvel.ai/icon.svg',
      url: 'https://arcvel.ai',
      priceRange: '$$',
      areaServed: 'Worldwide',
      description: 'Senior engineering for AI & agentic automation, software engineering, mobile engineering, and cloud & DevOps.',
      parentOrganization: { '@id': 'https://arcvel.ai/#organization' },
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`bg-background ${GeistSans.variable} ${GeistMono.variable} ${sora.variable} ${inter.variable}`}><body className="antialiased">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    {children}{process.env.NODE_ENV === 'production' && <Analytics />}
  </body></html>
}
