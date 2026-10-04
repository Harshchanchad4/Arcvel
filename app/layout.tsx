import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Inter, Sora } from 'next/font/google'
import './globals.css'

const sora = Sora({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sora', display: 'swap' })
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: { default: 'Arcvel | AI Software Development & Vetted Developers', template: '%s | Arcvel' },
  description: 'Arcvel builds AI agents, custom software, mobile apps, and cloud platforms—and helps HR teams hire engineer-vetted developers, shortlisted in days.',
  metadataBase: new URL('https://arcvel.ai'),
  alternates: { canonical: '/' },
  openGraph: { title: 'Arcvel | AI Software Development & Vetted Developers', description: 'Arcvel builds AI agents, custom software, mobile apps, and cloud platforms—and helps HR teams hire engineer-vetted developers, shortlisted in days.', type: 'website', url: 'https://arcvel.ai', siteName: 'Arcvel AI Solutions' },
  twitter: { card: 'summary_large_image', title: 'Arcvel | AI Software Development & Vetted Developers', description: 'Arcvel builds AI agents, custom software, mobile apps, and cloud platforms—and helps HR teams hire engineer-vetted developers, shortlisted in days.' },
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
      '@id': 'https://arcvel.ai/#organization',
      name: 'Arcvel AI Solutions',
      url: 'https://arcvel.ai',
      logo: 'https://arcvel.ai/icon.svg',
      description: 'Arcvel is an AI software development company and engineer-led tech recruitment partner: senior teams build AI, web, mobile, and cloud products, and HR teams hire vetted developers.',
      email: 'business@arcvel.tech',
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
      description: 'AI software development, custom software engineering, mobile app development, cloud & DevOps, and engineer-vetted developer recruitment.',
      parentOrganization: { '@id': 'https://arcvel.ai/#organization' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Arcvel services',
        itemListElement: [
          ['AI Agent Development & Automation', '/solutions/ai-automation'],
          ['Custom Software & Web App Development', '/solutions/software-engineering'],
          ['Mobile App Development', '/solutions/mobile'],
          ['Cloud & DevOps Services', '/solutions/cloud-devops'],
          ['Hire Vetted Developers (Tech Recruitment & IT Staffing)', '/recruitment'],
        ].map(([name, path]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, url: `https://arcvel.ai${path}` } })),
      },
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`bg-background ${GeistSans.variable} ${GeistMono.variable} ${sora.variable} ${inter.variable}`}><head>
    {/* Without JS, scroll-reveal and Motion entrances never run — show everything instead of leaving it at opacity 0. */}
    <noscript><style>{'[style*="opacity:0"],[style*="opacity: 0"],.capability-card,.profile-card,.case-card,.booking-card,.why-item,.trust-item,.process-step,.tech-group,.overlap-banner,.role-card,.faq-item{opacity:1!important;transform:none!important}'}</style></noscript>
  </head><body className="antialiased">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    {children}{process.env.NODE_ENV === 'production' && <Analytics />}
  </body></html>
}
