import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { GeistMono } from 'geist/font/mono'
import { Bricolage_Grotesque } from 'next/font/google'
import './globals.css'

// Logo wordmark only; the site uses General Sans.
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], weight: ['800'], variable: '--font-bricolage', display: 'swap' })
const generalSans = localFont({
  src: [
    { path: '../public/fonts/general-sans/regular.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/general-sans/medium.woff2', weight: '500', style: 'normal' },
    { path: '../public/fonts/general-sans/semibold.woff2', weight: '600', style: 'normal' },
    { path: '../public/fonts/general-sans/bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-general-sans',
  display: 'swap',
})

const homeTitle = 'arcvel | D2C Storefronts, CRM & Digital Experience'
const homeDescription = 'Arcvel advises, designs, and builds D2C storefronts, CRM experiences, and custom websites for manufacturers, guided by business outcomes.'

export const metadata: Metadata = {
  title: { default: homeTitle, template: '%s | arcvel' },
  description: homeDescription,
  metadataBase: new URL('https://arcvel.tech'),
  alternates: { canonical: '/' },
  openGraph: { title: homeTitle, description: homeDescription, type: 'website', url: 'https://arcvel.tech', siteName: 'arcvel AI Solutions' },
  twitter: { card: 'summary_large_image', title: homeTitle, description: homeDescription },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-light-32x32.png', type: 'image/png', sizes: '32x32', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', type: 'image/png', sizes: '32x32', media: '(prefers-color-scheme: dark)' },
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
      name: 'arcvel AI Solutions',
      url: 'https://arcvel.tech',
      logo: 'https://arcvel.tech/apple-icon.png',
      description: 'Arcvel advises and builds D2C storefronts, CRM experiences, and custom digital platforms for manufacturers and product teams.',
      email: 'business@arcvel.tech',
      sameAs: [],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://arcvel.tech/#website',
      url: 'https://arcvel.tech',
      name: 'arcvel AI Solutions',
      publisher: { '@id': 'https://arcvel.tech/#organization' },
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://arcvel.tech/#service',
      name: 'arcvel AI Solutions',
      image: 'https://arcvel.tech/icon.svg',
      url: 'https://arcvel.tech',
      priceRange: '$$',
      areaServed: 'Worldwide',
      description: 'D2C storefront and CRM engineering, digital experience consulting, custom websites and platforms for manufacturers, and senior product engineering.',
      parentOrganization: { '@id': 'https://arcvel.tech/#organization' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'arcvel services',
        itemListElement: [
          ['D2C Brand & Shopify Development', '/d2c'],
          ['CRM Integration & Customer Experience', '/solutions/software-engineering'],
          ['Manufacturing Websites & Digital Platforms', '/solutions/software-engineering'],
          ['Digital Experience Consulting', '/services'],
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
  return <html lang="en" className={`bg-background ${generalSans.variable} ${GeistMono.variable} ${bricolage.variable}`}><head>
    {/* Without JS, scroll-reveal and Motion entrances never run — show everything instead of leaving it at opacity 0. */}
    <noscript><style>{'[style*="opacity:0"],[style*="opacity: 0"],.reveal,.capability-card,.profile-card,.case-card,.booking-card,.why-item,.trust-item,.process-step,.tech-group,.overlap-banner,.role-card,.faq-item{opacity:1!important;transform:none!important}'}</style></noscript>
  </head><body className="antialiased">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    {children}
    {/* Cloudflare Web Analytics: cookieless page views and Core Web Vitals. The
        token comes from Cloudflare dashboard → Analytics & Logs → Web Analytics. */}
    {process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN && (
      <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN })} />
    )}
  </body></html>
}
