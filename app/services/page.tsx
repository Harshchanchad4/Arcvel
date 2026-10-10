import { pageMetadata } from '@/lib/metadata'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { CapabilityShowcase, TechStack, ServicesHero, EngagementModels } from '@/components/motion-sections'
import { Faq } from '@/components/faq'
import { serviceLinks, techGroups, serviceFaqs } from '@/lib/site-data'

export const metadata = pageMetadata('Software Engineering & AI Development Services', 'End-to-end AI development, software engineering, mobile app development, and cloud DevOps services for ambitious teams.', '/services')

const engagementModels: [string, string][] = [
  ['Fixed-scope projects', 'A focused team and clear deliverables for a defined outcome.'],
  ['Dedicated engineering teams', 'Experienced engineers who integrate with your existing product organization.'],
  ['Staff augmentation', 'Add the technical capacity you need without adding unnecessary layers.'],
  ['Long-term partnerships', 'Ongoing engineering support, modernization, and scaling.'],
]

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

        <section id="technology" className="section approach-section">
          <div className="shell">
            <SectionHeading eyebrow="TECHNOLOGY" title="Tools we use" copy="We pick the stack that fits the problem and your team, not the one that is in fashion." />
            <TechStack groups={techGroups} />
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
      </main>
    </SiteShell>
  )
}
