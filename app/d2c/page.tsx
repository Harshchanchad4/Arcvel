import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { Faq } from '@/components/faq'
import { pageMetadata } from '@/lib/metadata'
import { d2cFaqs, d2cFluency, d2cPillars, d2cPlatforms, d2cProblems } from '@/lib/site-data'

export const metadata = pageMetadata(
  'Shopify & D2C E-commerce Development Agency',
  'D2C commerce specialists: Shopify, Shopify Plus, Fynd, and custom headless storefronts, conversion and checkout optimisation, retention and subscriptions, and AI for commerce.',
  '/d2c',
)

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'D2C Brand Technology & Shopify Development',
  description: 'Shopify and headless storefronts, conversion optimisation, retention systems, operations integrations, and AI for direct-to-consumer brands.',
  serviceType: 'E-commerce development',
  provider: { '@type': 'Organization', name: 'Arcvel AI Solutions', url: 'https://arcvel.tech' },
  areaServed: 'Worldwide',
  url: 'https://arcvel.tech/d2c',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'D2C services',
    itemListElement: d2cPillars.map(p => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.eyebrow } })),
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: d2cFaqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
}

export default function D2C() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="D2C & E-COMMERCE"
          title="Shopify and e-commerce development for D2C brands."
          copy="Shopify, Fynd, and custom headless commerce are our home ground. We build the storefront, checkout, retention, and AI systems behind D2C brands, so more traffic converts, more customers come back, and the store holds up on sale day."
          primary={{ label: 'Get a free store audit', href: '/contact' }}
          secondary={{ label: 'What we build', href: '#build' }}
        />

        <section className="section home-process">
          <div className="shell">
            <SectionHeading title="Problems we fix for D2C brands" copy="Every brand hits the same walls as it grows. We start with the one costing you the most revenue." />
            <div className="home-services">
              {d2cProblems.map(([title, copy]) => (
                <div className="home-service reveal" key={title}><h3>{title}</h3><p>{copy}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="platforms" className="section shell">
          <SectionHeading title="Shopify, Fynd, or custom" copy="We recommend the platform that fits your catalogue, channels, and stage, not the one we happen to prefer." />
          <div className="home-cases">
            {d2cPlatforms.map(p => (
              <article className="home-case reveal" key={p.title}>
                <h3>{p.title}</h3>
                <p className="home-case-copy">{p.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="build" className="section shell">
          <SectionHeading title="What we build for D2C brands" />
          <div className="solution-rows">
            {d2cPillars.map((p, i) => (
              <article id={p.href.split('#')[1]} className="solution-row reveal" key={p.tab}>
                <span className="solution-row-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="solution-row-main">
                  <h2>{p.tab}</h2>
                  <p className="solution-row-title">{p.title}</p>
                  <p>{p.copy}</p>
                  <Link href="/contact" className="home-text-link">Talk to us about {p.tab.toLowerCase()} <ArrowRight className="size-4" /></Link>
                </div>
                <div className="solution-row-panel">
                  <p className="solution-row-label">What we build</p>
                  <ul>
                    {p.points.map(pt => <li key={pt}><Check className="size-4 shrink-0" aria-hidden="true" />{pt}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section home-process">
          <div className="shell">
            <SectionHeading title="We speak D2C" copy="You won't need to explain RTO, AOV, or why COD-to-prepaid matters. We start from the numbers your brand is measured on." />
            <div className="tech-grid mt-12">
              {d2cFluency.map(([group, terms]) => (
                <div className="tech-group" key={group}>
                  <p>{group}</p>
                  <div>{terms.map(t => <span key={t}>{t}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section shell">
          <SectionHeading title="Questions D2C founders ask us" />
          <Faq items={d2cFaqs} />
        </section>

        <CTA title="Running a D2C brand?" copy="Share your store URL. We'll come back with the three changes we would make first, and what each is likely worth." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </main>
    </SiteShell>
  )
}
