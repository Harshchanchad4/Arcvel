import Link from 'next/link'
import { Check } from 'lucide-react'
import { CTA, PhotoBand, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/metadata'
import { industryData } from '@/lib/site-data'
import { industryImages } from '@/lib/images'

export async function generateStaticParams() {
  return Object.keys(industryData).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = industryData[slug]
  if (!item) return pageMetadata('Industries', 'Arcvel industry expertise and software engineering services.', '/industries/' + slug)
  return pageMetadata(item.seoTitle, item.seoDescription, '/industries/' + slug)
}

export default async function IndustryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = industryData[slug] || industryData.fintech
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: item.seoTitle,
    description: item.seoDescription,
    serviceType: item.seoTitle,
    provider: { '@type': 'Organization', name: 'Arcvel AI Solutions', url: 'https://arcvel.tech' },
    areaServed: 'Worldwide',
    url: `https://arcvel.tech/industries/${slug}`,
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
          primary={{ label: 'Discuss your project', href: '/contact' }}
          secondary={{ label: 'What we build', href: '#build' }}
        >
          <p className="svc-panel-label">What we build</p>
          <div className="tag-list">{item.items.map(i => <span key={i}>{i}</span>)}</div>
        </SplitHero>
        <section id="build" className="section shell">
          {industryImages[`/industries/${slug}`] && <PhotoBand image={industryImages[`/industries/${slug}`]} className="mb-16" />}
          <SectionHeading title="Our approach" />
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
        <CTA title="Building in this industry?" copy="Bring us the problem. We will bring engineering that already understands your domain." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([['Industries', '/industries'], [item.seoTitle, `/industries/${slug}`]])) }} />
      </main>
    </SiteShell>
  )
}
