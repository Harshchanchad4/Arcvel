import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/metadata'
import { solutionData as data, solutionExtras } from '@/lib/solutions'
import { servedCountries, techStack } from '@/lib/site-data'
import { SolutionExamples, SolutionProcess, SolutionWalkthrough } from '@/components/solution-sections'
import { TechLogos } from '@/components/tech-logos'
import { Faq } from '@/components/faq'

export async function generateStaticParams() {
  return Object.keys(data).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = data[slug]
  if (!item) return pageMetadata('Solutions', 'arcvel solution capabilities and engineering services.', '/solutions/' + slug)
  return pageMetadata(item.seoTitle, item.seoDescription, '/solutions/' + slug)
}

export default async function SolutionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const key = data[slug] ? slug : 'software-engineering'
  const item = data[key]
  const extra = solutionExtras[key]
  const stack = extra.stackGroups.flatMap(name => techStack.filter(g => g.group === name))
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: extra.faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  }
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: item.seoTitle,
    description: item.seoDescription,
    serviceType: item.seoTitle,
    provider: { '@id': 'https://arcvel.tech/#organization' },
    areaServed: servedCountries.map(name => ({ '@type': 'Country', name })),
    url: `https://arcvel.tech/solutions/${slug}`,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: item.seoTitle,
      itemListElement: item.items.map(i => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i } })),
    },
  }
  return (
    <SiteShell>
      <main className="solution-theme">
        <SplitHero
          eyebrow={item.eyebrow}
          title={item.title}
          copy={item.copy}
          primary={{ label: 'Discuss this capability', href: '/contact' }}
          secondary={{ label: 'See what we build', href: '#capabilities' }}
        >
            <figure className={`sol-hero-photo sol-hero-photo-${key}`}>
            <Image src={extra.heroImage.src} alt={extra.heroImage.alt} fill priority sizes="(max-width: 900px) 100vw, 560px" />
              <figcaption>Arcvel / capability study</figcaption>
          </figure>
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
        <section id="examples" className="section approach-section">
          <div className="shell">
            <SectionHeading title="Examples of what we build" copy={extra.examplesCopy} />
            <SolutionExamples items={extra.examples} />
          </div>
        </section>

        <section id="example" className="section shell">
          <SolutionWalkthrough {...extra.walkthrough} />
        </section>

        <section id="process" className="section approach-section">
          <div className="shell">
            <SectionHeading title="How an engagement runs" copy="Typical phases. Exact timing depends on scope, and you get it in writing before we start." />
            <SolutionProcess items={extra.process} />
          </div>
        </section>

        <section id="stack" className="section shell">
          <SectionHeading title="Tools we use for this" copy="Picked for the problem and your team, not for fashion." action={{ label: 'Full technology stack', href: '/services#technology' }} />
          <div className="mt-12"><TechLogos groups={stack} /></div>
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
        <section id="faq" className="section shell">
          <SectionHeading title="Common questions" />
          <Faq items={extra.faqs} />
        </section>

        <CTA />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([['Solutions', '/solutions'], [item.seoTitle, `/solutions/${slug}`]])) }} />
      </main>
    </SiteShell>
  )
}
