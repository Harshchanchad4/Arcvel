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
          eyebrow="INDUSTRIES"
          title="Software and AI development for the industries we know."
          copy="Most of our work is with D2C and e-commerce brands. We also build for fintech, healthcare, SaaS, logistics, and professional services, and we start from the rules and constraints each one brings."
          primary={{ label: 'Discuss your project', href: '/contact' }}
          secondary={{ label: 'See industries', href: '#industries' }}
        />

        <section id="industries" className="section shell">
          <SectionHeading title="Industries we work in" copy="Pick yours to see what we build there, the problems we solve, and how we handle its rules." />
          <div className="mt-12"><CardGrid items={industryLinks.map(i => ({ title: i.title, copy: i.copy, href: i.href, cta: 'Explore industry', image: industryImages[i.href] }))} /></div>
        </section>

        <CTA title="Work in a different industry?" copy="Tell us about your domain and its rules. We will tell you honestly how well we know it." />
      </main>
    </SiteShell>
  )
}
