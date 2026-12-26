import { CTA, PhotoBand, SectionHeading, SiteShell } from '@/components/site'
import { SolutionStack, SplitHero, TechStack } from '@/components/motion-sections'
import { Faq } from '@/components/faq'
import { industryImages } from '@/lib/images'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/metadata'
import { d2cFaqs, d2cFluency, d2cPillars, d2cPlatforms, d2cProblems, servedCountries } from '@/lib/site-data'

export const metadata = pageMetadata(
  'Shopify & D2C E-commerce Development Agency',
  'Shopify, Shopify Plus, Strapi, Fynd, and headless storefronts for D2C brands in the US, UK, Europe, and India, plus checkout, retention, and AI for commerce.',
  '/d2c',
)

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'D2C Brand Technology & Shopify Development',
  description: 'Shopify and headless storefronts, conversion optimisation, retention systems, operations integrations, and AI for direct-to-consumer brands.',
  serviceType: 'E-commerce development',
  provider: { '@id': 'https://arcvel.tech/#organization' },
  areaServed: servedCountries.map(name => ({ '@type': 'Country', name })),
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
      <main className="d2c-theme">
        <SplitHero
          eyebrow="D2C & E-COMMERCE"
          title="Shopify and e-commerce development for D2C brands."
          copy="Shopify, Fynd, and custom headless commerce are our home ground. We build the storefront, checkout, retention, and AI systems behind D2C brands, for brands selling in the US, UK, Europe, India, and beyond, so more traffic converts, more customers come back, and the store holds up on sale day."
          primary={{ label: 'Get a free store audit', href: '/contact' }}
          secondary={{ label: 'What we build', href: '#build' }}
        />

        <div className="shell pb-16 md:pb-24">
          <PhotoBand image={industryImages['/d2c']} />
        </div>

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
          <SectionHeading title="Shopify, Strapi, Fynd, or custom" copy="We recommend the platform that fits your catalogue, channels, and stage, not the one we happen to prefer." />
          <div className="home-cases home-cases-4">
            {d2cPlatforms.map(p => (
              <article id={p.id} className="home-case reveal" key={p.title}>
                <h3>{p.title}</h3>
                <p className="home-case-copy">{p.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="build" className="section shell">
          <SectionHeading title="What we build for D2C brands" />
          <SolutionStack items={d2cPillars.map(p => ({ id: p.href.split('#')[1], tab: p.tab, title: p.title, copy: p.copy, points: p.points, cta: { label: `Talk to us about ${p.tab.toLowerCase()}`, href: '/contact' } }))} label="What we build" />
        </section>

        <section className="section home-process">
          <div className="shell">
            <SectionHeading title="We speak D2C" copy="You won't need to explain RTO, AOV, or why COD-to-prepaid matters. We start from the numbers your brand is measured on." />
            <TechStack groups={d2cFluency} />
          </div>
        </section>

        <section id="faq" className="section shell">
          <SectionHeading title="Questions D2C founders ask us" />
          <Faq items={d2cFaqs} />
        </section>

        <CTA title="Running a D2C brand?" copy="Share your store URL. We'll come back with the three changes we would make first, and what each is likely worth." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([['D2C & E-commerce', '/d2c']])) }} />
      </main>
    </SiteShell>
  )
}
