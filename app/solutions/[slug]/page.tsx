import Link from 'next/link'
import { Check } from 'lucide-react'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/metadata'
import { solutionData as data } from '@/lib/solutions'

export async function generateStaticParams() {
  return Object.keys(data).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = data[slug]
  if (!item) return pageMetadata('Solutions', 'Arcvel solution capabilities and engineering services.', '/solutions/' + slug)
  return pageMetadata(item.seoTitle, item.seoDescription, '/solutions/' + slug)
}

export default async function SolutionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = data[slug] || data['software-engineering']
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: item.seoTitle,
    description: item.seoDescription,
    serviceType: item.seoTitle,
    provider: { '@type': 'Organization', name: 'Arcvel AI Solutions', url: 'https://arcvel.tech' },
    areaServed: 'Worldwide',
    url: `https://arcvel.tech/solutions/${slug}`,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: item.seoTitle,
      itemListElement: item.items.map(i => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i } })),
    },
  }
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow={item.eyebrow}
          title={item.title}
          copy={item.copy}
          primary={{ label: 'Discuss this capability', href: '/contact' }}
          secondary={{ label: 'See what we build', href: '#capabilities' }}
        >
          <p className="svc-panel-label">In this capability</p>
          <div className="tag-list">{item.items.map(i => <span key={i}>{i}</span>)}</div>
        </SplitHero>
        <section id="capabilities" className="section shell">
          <SectionHeading title="What we build and how" />
          <div className="home-services home-services-2">
            {item.sections.map(([title, copy]) => (
              <div className="home-service reveal" key={title}><h3>{title}</h3><p>{copy}</p></div>
            ))}
          </div>
        </section>
        <section className="section approach-section">
          <div className="shell pillars-panel">
            <div className="pillars-panel-main">
              <h2 className="solution-outcomes-title">{item.outcomesTitle}</h2>
              <p className="pillars-copy">{item.outcomesCopy}</p>
              <Link href="/contact" className="home-text-link">Talk to an engineer</Link>
            </div>
            <ul className="pillars-points">
              {item.outcomes.map(pt => (
                <li key={pt}><Check className="size-4 shrink-0" aria-hidden="true" /> {pt}</li>
              ))}
            </ul>
          </div>
        </section>
        <CTA />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([['Solutions', '/solutions'], [item.seoTitle, `/solutions/${slug}`]])) }} />
      </main>
    </SiteShell>
  )
}
