import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { pageMetadata } from '@/lib/metadata'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { pillars } from '@/lib/site-data'

export const metadata = pageMetadata('AI Agent, Software, Mobile & Cloud Development Solutions', 'AI agent development, custom software and API development, mobile app development, and cloud & DevOps services from a senior engineering team.', '/solutions')

export default function Solutions() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="SOLUTIONS"
          title="AI, software, mobile, and cloud engineering."
          copy="Four areas we build in, usually combined on one project. We start from the outcome you need, then pick the architecture and stack that fit it."
          primary={{ label: 'Start a project', href: '/contact' }}
          secondary={{ label: 'See the four areas', href: '#solutions' }}
        />

        <section id="solutions" className="section shell">
          <SectionHeading title="Solution areas" />
          <div className="solution-rows">
            {pillars.map((p, i) => (
              <article className="solution-row reveal" key={p.tab}>
                <span className="solution-row-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="solution-row-main">
                  <h2>{p.tab}</h2>
                  <p className="solution-row-title">{p.title}</p>
                  <p>{p.copy}</p>
                  <Link href={p.href} className="home-text-link">Explore {p.tab} <ArrowRight className="size-4" /></Link>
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

        <CTA />
      </main>
    </SiteShell>
  )
}
