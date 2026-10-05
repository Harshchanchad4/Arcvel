import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { CTA, PhotoBand, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { HireDevelopersBand } from '@/components/hiring-trust'
import { Faq } from '@/components/faq'
import { pageMetadata } from '@/lib/metadata'
import { industryImages } from '@/lib/images'
import { d2cFaqs, d2cFluency, d2cPillars, d2cPlatforms, d2cProblems } from '@/lib/site-data'

export const metadata = pageMetadata(
  'Shopify & D2C Brand Development Agency',
  'D2C commerce specialists: Shopify, Shopify Plus, Fynd, and custom headless storefronts, conversion and checkout optimisation, retention and subscriptions, and AI for commerce.',
  '/d2c',
)

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'D2C Brand Technology & Shopify Development',
  description: 'Shopify and headless storefronts, conversion optimisation, retention systems, operations integrations, and AI for direct-to-consumer brands.',
  serviceType: 'E-commerce development',
  provider: { '@type': 'Organization', name: 'Arcvel AI Solutions', url: 'https://arcvel.ai' },
  areaServed: 'Worldwide',
  url: 'https://arcvel.ai/d2c',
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
          eyebrow="FOR D2C BRANDS"
          title="The tech partner for D2C brands that want to own their growth."
          copy="Shopify, Fynd, and custom commerce are our home ground. We build and scale the storefronts, checkout, retention, and AI systems behind direct-to-consumer brands—so more traffic converts, more customers come back, and the store holds up on sale day."
          primary={{ label: 'Get a free store audit', href: '/contact' }}
          secondary={{ label: 'What we build', href: '#storefront' }}
          trust={['Shopify', 'Fynd', 'Custom & headless']}
        >
          <p className="svc-panel-label">What we do for D2C brands</p>
          <ul className="svc-panel-list">
            {d2cPillars.map((p, i) => (
              <li key={p.tab}><span className="svc-panel-idx">{String(i + 1).padStart(2, '0')}</span> {p.tab}</li>
            ))}
          </ul>
          <p className="svc-panel-flow">Audit <span>→</span> Prioritise <span>→</span> Build <span>→</span> Measure <span>→</span> Scale</p>
        </SplitHero>

        <section className="section approach-section">
          <div className="shell">
            <SectionHeading eyebrow="SOUND FAMILIAR?" title="The problems that stall D2C growth—and the ones we fix." copy="Every D2C brand hits the same walls as it scales. We start with the one costing you the most revenue." />
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {d2cProblems.map(([title, copy], i) => (
                <article className="profile-card" key={title}>
                  <span className="industry-number">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="platforms" className="section shell">
          <PhotoBand image={industryImages['/d2c']} caption="D2C & e-commerce brands" className="mb-20" />
          <SectionHeading eyebrow="PLATFORMS" title="Shopify, Fynd, or custom—we build on whichever fits your brand." copy="We are fluent in the platforms most D2C brands run on, so the recommendation follows your catalogue, channels, and growth stage rather than our habits." />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {d2cPlatforms.map(p => (
              <article className="capability-card" key={p.title}>
                <p className="eyebrow">{p.label}</p>
                <h3>{p.title}</h3>
                <p className="card-copy">{p.copy}</p>
              </article>
            ))}
          </div>
        </section>

        {d2cPillars.map((p, i) => {
          const id = p.href.split('#')[1]
          return (
            <section id={id} key={p.tab} className={i % 2 ? 'section' : 'section approach-section'}>
              <div className="shell pillars-panel">
                <div className="pillars-panel-main">
                  <p className="eyebrow">{String(i + 1).padStart(2, '0')} · {p.eyebrow}</p>
                  <h3>{p.title}</h3>
                  <p className="pillars-copy">{p.copy}</p>
                  <Link href="/contact" className="card-link">Talk to us about {p.tab.toLowerCase()} <ArrowUpRight className="size-4" /></Link>
                </div>
                <ul className="pillars-points">
                  {p.points.map(pt => (
                    <li key={pt}><Check className="size-4 shrink-0" aria-hidden="true" /> {pt}</li>
                  ))}
                </ul>
              </div>
            </section>
          )
        })}

        <section className="section shell">
          <SectionHeading eyebrow="WE SPEAK D2C" title="Fluent in the platforms, metrics, and flows that run a D2C brand." copy="You won't need to explain RTO, AOV, or why COD-to-prepaid matters. We start from the numbers your brand is measured on." />
          <div className="tech-grid mt-12">
            {d2cFluency.map(([group, terms]) => (
              <div className="tech-group" key={group}>
                <p>{group}</p>
                <div>{terms.map(t => <span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <HireDevelopersBand />

        <section id="faq" className="section shell">
          <SectionHeading eyebrow="FAQ" title="Questions D2C founders ask us." />
          <Faq items={d2cFaqs} />
        </section>

        <CTA title="Running a D2C brand?" copy="Share your store URL. We'll come back with the three changes we'd make first—and what each is likely worth." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </main>
    </SiteShell>
  )
}
