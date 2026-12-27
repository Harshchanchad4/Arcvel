import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { PlatformEcosystem, commerceTools } from '@/components/platform-ecosystem'
import { IndustryCardGrid, IndustryChallenges, IndustryCommerce, IndustryCompliance, IndustrySolutions } from '@/components/industry-sections'
import { Faq } from '@/components/faq'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/metadata'
import { industryData, serviceLinks, servedCountries, solutionLinks } from '@/lib/site-data'
import { industryExtras } from '@/lib/industries'
import { industryImages, serviceImages } from '@/lib/images'

export async function generateStaticParams() {
  return Object.keys(industryData).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const extra = industryExtras[slug]
  if (!Object.hasOwn(industryExtras, slug)) notFound()
  return pageMetadata(extra.seoTitle, extra.seoDescription, '/industries/' + slug)
}

// Title and copy for the related-solution cards, from the solution and service lists.
const linkInfo = (href: string) => {
  if (href === '/recruitment') return { title: 'Dedicated developers', copy: 'Senior engineers who join your team, on contract or long term.' }
  const s = solutionLinks.find(l => l.href === href) ?? serviceLinks.find(l => l.href === href)
  return { title: s?.title ?? href, copy: s?.copy ?? '' }
}

export default async function IndustryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!Object.hasOwn(industryData, slug) || !Object.hasOwn(industryExtras, slug)) notFound()
  const item = industryData[slug]
  const extra = industryExtras[slug]
  const photo = industryImages[`/industries/${slug}`]
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: extra.seoTitle,
    description: extra.seoDescription,
    serviceType: item.seoTitle,
    provider: { '@id': 'https://arcvel.tech/#organization' },
    areaServed: servedCountries.map(name => ({ '@type': 'Country', name })),
    url: `https://arcvel.tech/industries/${slug}`,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: item.seoTitle,
      itemListElement: extra.solutions.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.copy } })),
    },
  }
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: extra.faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  }
  return (
    <SiteShell>
      <main className="solution-theme">
        <SplitHero
          eyebrow={item.eyebrow}
          title={item.title}
          copy={item.copy}
          primary={{ label: 'Discuss your project', href: '/contact' }}
          secondary={{ label: 'See the solutions', href: '#solutions' }}
        >
          {photo && <figure className="sol-hero-photo"><Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 900px) 100vw, 560px" /></figure>}
          <p className="svc-panel-label">What we build</p>
          <div className="tag-list">{item.items.map(i => <span key={i}>{i}</span>)}</div>
        </SplitHero>

        <section id="challenges" className="section approach-section">
          <div className="shell">
            <SectionHeading title={`Problems ${extra.name} teams face`} copy="The issues we hear most, from teams in the US, UK, Europe, India, and beyond. Each solution below shows which ones it fixes." />
            <IndustryChallenges items={extra.challenges} />
          </div>
        </section>

        <section id="solutions" className="section shell">
          <SectionHeading title="Solutions, and how the technology helps" copy="What we build to fix those problems, and why it works." />
          <IndustrySolutions items={extra.solutions} />
        </section>

        <PlatformEcosystem
          id="integrations"
          intro={`Examples of platforms and workflows we can connect for ${extra.name} teams.`}
          tools={extra.integrations.flatMap(([use, names], index) =>
            names.slice(0, index < 2 ? 2 : 1).map(name => ({
              name,
              use,
              icon: commerceTools.find(tool => tool.name === name)?.icon,
            })),
          )}
        />

        <section id="build" className="section shell">
          <SectionHeading title="How arcvel helps" copy="One senior team that already knows the domain, from the first plan to running it in production." />
          <div className="home-services home-services-2">
            {item.sections.map(([title, copy]) => (
              <div className="home-service reveal" key={title}><h3>{title}</h3><p>{copy}</p></div>
            ))}
          </div>
        </section>

        <section id="compliance" className="section approach-section">
          <div className="shell">
            <SectionHeading title="Built for the rules in your market" copy="The regulations and standards we design around in each region. Final sign-off stays with your compliance and legal team." />
            <IndustryCompliance regions={extra.compliance} />
          </div>
        </section>

        <section className="section shell">
          <IndustryCommerce {...extra.commerce} />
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

        <section id="related" className="section shell">
          <SectionHeading title="Related solutions" />
          <div className="mt-12"><IndustryCardGrid items={extra.related.map(href => ({ ...linkInfo(href), href, cta: 'Explore', image: serviceImages[href] }))} /></div>
        </section>

        <section id="faq" className="section approach-section">
          <div className="shell">
            <SectionHeading title="Common questions" />
            <Faq items={extra.faqs} />
          </div>
        </section>

        <CTA title="Building in this industry?" copy="Bring us the problem. We will bring engineering that already understands your domain." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([['Industries', '/industries'], [item.seoTitle, `/industries/${slug}`]])) }} />
      </main>
    </SiteShell>
  )
}
