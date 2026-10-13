import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Bricolage_Grotesque, Inter, Schibsted_Grotesk } from 'next/font/google'
import './globals.css'

// Logo wordmark only; headings use Geist.
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], weight: ['800'], variable: '--font-bricolage', display: 'swap' })
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: { default: 'Arcvel | AI-Native Software Engineering & Dedicated Developers', template: '%s | Arcvel' },
  description: 'Arcvel is an AI-native engineering company with deep D2C commerce experience. We build custom software and AI systems, and our engineers join product teams at companies worldwide.',
  metadataBase: new URL('https://arcvel.tech'),
  alternates: { canonical: '/' },
  openGraph: { title: 'Arcvel | AI-Native Software Engineering & Dedicated Developers', description: 'Arcvel is an AI-native engineering company with deep D2C commerce experience. We build custom software and AI systems, and our engineers join product teams at companies worldwide.', type: 'website', url: 'https://arcvel.tech', siteName: 'Arcvel AI Solutions' },
  twitter: { card: 'summary_large_image', title: 'Arcvel | AI-Native Software Engineering & Dedicated Developers', description: 'Arcvel is an AI-native engineering company with deep D2C commerce experience. We build custom software and AI systems, and our engineers join product teams at companies worldwide.' },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-dark-32x32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/apple-icon.png',
  },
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
      '@id': 'https://arcvel.tech/#organization',
      name: 'Arcvel AI Solutions',
      url: 'https://arcvel.tech',
      logo: 'https://arcvel.tech/icon.svg',
      description: 'Arcvel is an AI-native engineering company specialising in D2C commerce and custom software, with engineers who embed in product teams worldwide.',
      email: 'business@arcvel.tech',
      sameAs: [],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://arcvel.tech/#website',
      url: 'https://arcvel.tech',
      name: 'Arcvel AI Solutions',
      publisher: { '@id': 'https://arcvel.tech/#organization' },
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://arcvel.tech/#service',
      name: 'Arcvel AI Solutions',
      image: 'https://arcvel.tech/icon.svg',
      url: 'https://arcvel.tech',
      priceRange: '$$',
      areaServed: 'Worldwide',
      description: 'AI-native custom software development, D2C and Shopify development, AI agents, dedicated developers for global teams, mobile apps, and cloud & DevOps.',
      parentOrganization: { '@id': 'https://arcvel.tech/#organization' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Arcvel services',
        itemListElement: [
          ['D2C Brand & Shopify Development', '/d2c'],
          ['Dedicated AI-Native Developers', '/recruitment'],
          ['AI Agent Development & Automation', '/solutions/ai-automation'],
          ['Custom Software & Web App Development', '/solutions/software-engineering'],
          ['Mobile App Development', '/solutions/mobile'],
          ['Cloud & DevOps Services', '/solutions/cloud-devops'],
        ].map(([name, path]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, url: `https://arcvel.tech${path}` } })),
      },
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`bg-background ${GeistSans.variable} ${GeistMono.variable} ${inter.variable} ${bricolage.variable} ${schibsted.variable}`}><head>
    {/* Without JS, scroll-reveal and Motion entrances never run — show everything instead of leaving it at opacity 0. */}
    <noscript><style>{'[style*="opacity:0"],[style*="opacity: 0"],.reveal,.capability-card,.profile-card,.case-card,.booking-card,.why-item,.trust-item,.process-step,.tech-group,.overlap-banner,.role-card,.faq-item{opacity:1!important;transform:none!important}'}</style></noscript>
  </head><body className="antialiased">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    {children}{process.env.NODE_ENV === 'production' && <Analytics />}
  </body></html>
}
