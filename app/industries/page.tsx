import { pageMetadata } from '@/lib/metadata'
import { CardGrid, CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { industryLinks } from '@/lib/site-data'
import { industryImages } from '@/lib/images'

export const metadata = pageMetadata('Industries: D2C Brands, Fintech, Healthcare & More', 'D2C and e-commerce brands are our focus. We also build software and AI for fintech, healthcare, SaaS, logistics, and professional services—around the realities of each domain.', '/industries')

export default function Industries() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="INDUSTRIES & DOMAINS"
          title="Software and AI expertise, adapted to the industries we know best."
          copy="D2C brands are our primary focus—conversion, retention, and sale-day scale are where we do our deepest work. We bring the same domain-aware engineering to fintech compliance, healthcare privacy, and the other industries we know well."
          primary={{ label: 'Discuss your domain', href: '/contact' }}
          secondary={{ label: 'Explore industries', href: '#industries' }}
          trust={['Domain-aware engineering', 'Senior team', 'Compliance-conscious']}
        >
          <p className="svc-panel-label">Where we go deep</p>
          <ul className="svc-panel-list">
            {industryLinks.map((ind, i) => (
              <li key={ind.href}><span className="svc-panel-idx">{String(i + 1).padStart(2, '0')}</span> {ind.title}</li>
            ))}
          </ul>
        </SplitHero>

        <section id="industries" className="section shell">
          <SectionHeading eyebrow="WHERE WE GO DEEP" title="D2C first. Five more industries we know deeply." copy="These are the domains where we have shipped the most work—so we start with the constraints that actually matter to your business, not a blank slate." />
          <div className="mt-12"><CardGrid items={industryLinks.map(i => ({ title: i.title, copy: i.copy, href: i.href, label: 'INDUSTRY', cta: 'Explore industry', image: industryImages[i.href] }))} /></div>
        </section>

        <CTA title="Work in an industry we should know?" copy="Tell us about your domain. We'll bring engineering that already understands its constraints." />
      </main>
    </SiteShell>
  )
}
