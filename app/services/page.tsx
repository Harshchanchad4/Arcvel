import { pageMetadata } from '@/lib/metadata'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { CapabilityShowcase, ServicesHero, EngagementModels } from '@/components/motion-sections'
import { TechLogos } from '@/components/tech-logos'
import { Faq } from '@/components/faq'
import { ServiceDetails } from '@/components/services-sections'
import { serviceLinks, techStack, serviceFaqs, serviceDetails, servedCountries } from '@/lib/site-data'

export const metadata = pageMetadata('Software & AI Development Services for US, UK & EU Teams', 'AI development, software engineering, mobile apps, data engineering, modernization, and cloud DevOps for companies in the US, UK, Europe, and worldwide.', '/services')

const engagementModels: [string, string][] = [
  ['Fixed-scope projects', 'A focused team and clear deliverables for a defined outcome.'],
  ['Dedicated engineering teams', 'Experienced engineers who integrate with your existing product organization.'],
  ['Staff augmentation', 'Add the technical capacity you need without adding unnecessary layers.'],
  ['Long-term partnerships', 'Ongoing engineering support, modernization, and scaling.'],
]

// Each service, with the countries we deliver to, for search engines.
const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': serviceLinks.map(s => ({
    '@type': 'Service',
    name: s.title,
    description: s.copy,
    url: `https://arcvel.tech${s.href ?? '/services'}`,
    provider: { '@id': 'https://arcvel.tech/#organization' },
    areaServed: servedCountries.map(name => ({ '@type': 'Country', name })),
  })),
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: serviceFaqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
}

export default function Services() {
  return (
    <SiteShell>
      <main>
        <ServicesHero />

        <section id="capabilities" className="section shell">
          <SectionHeading eyebrow="WHAT WE DO" title="What we build" copy="Pick an area to see what it covers." />
          <CapabilityShowcase items={serviceLinks} />
        </section>

        <section id="beyond-the-build" className="section shell">
          <SectionHeading eyebrow="SUPPORT, MODERNIZATION, PRODUCT, AND DATA" title="Beyond the first build" copy="Long-term support, modernization, new products, and data for D2C and e-commerce brands first, and for product teams in other industries, across the US, UK, Europe, and beyond." />
          <ServiceDetails items={serviceDetails} />
        </section>

        <section id="technology" className="section approach-section">
          <div className="shell">
            <div className="tl-head">
              <div>
                <p className="tl-pill">+ Proven technologies</p>
                <h2>The technology stack behind what we build</h2>
              </div>
              <p>We pick the stack that fits the problem and your team, not the one that is in fashion. These are the tools our engineers ship to production with.</p>
            </div>
            <TechLogos groups={techStack} />
          </div>
        </section>

        <section id="engagement" className="section shell">
          <SectionHeading eyebrow="HOW WE ENGAGE" title="Ways to work with us" copy="Pick the setup that fits. The engineers are the same either way." action={{ label: "Tell us what you're building", href: '/contact' }} />
          <EngagementModels items={engagementModels} />
        </section>

        <section id="faq" className="section approach-section">
          <div className="shell">
            <SectionHeading eyebrow="FAQ" title="Common questions" />
            <Faq items={serviceFaqs} />
          </div>
        </section>

        <CTA />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
      </main>
    </SiteShell>
  )
}
