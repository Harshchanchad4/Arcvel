import Image from 'next/image'
import { Check } from 'lucide-react'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { pageMetadata } from '@/lib/metadata'
import { workImages } from '@/lib/images'
import { projects } from '@/lib/work'

export const metadata = pageMetadata('Software Development Case Studies & Work', 'The D2C, AI, SaaS, and mobile systems Arcvel builds for ambitious teams—the problems, the approach, and the stack behind each engagement.', '/work')

// D2C first; everything else keeps its authored order (stable sort).
const orderedProjects = [...projects].sort((a, b) => Number(b.category === 'D2C') - Number(a.category === 'D2C'))

export default function Work() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="OUR WORK"
          title="The software systems we build, and how we build them."
          copy="Selected client projects—the problem, the approach, and the stack. Want to see work relevant to yours? Ask for a walkthrough on an intro call."
          primary={{ label: 'Start a Project', href: '/contact' }}
          secondary={{ label: 'See engagements', href: '#work' }}
          trust={['Senior engineers', 'Any stack', 'Idea → production']}
        >
          <p className="svc-panel-label">Where our clients work</p>
          <ul className="svc-panel-list">
            <li><span className="svc-panel-idx">01</span> D2C &amp; e-commerce brands</li>
            <li><span className="svc-panel-idx">02</span> AI &amp; agentic automation</li>
            <li><span className="svc-panel-idx">03</span> SaaS &amp; platform builds</li>
            <li><span className="svc-panel-idx">04</span> Restaurants &amp; food delivery</li>
          </ul>
        </SplitHero>

        <section id="work" className="section shell">
          <SectionHeading eyebrow="OUR SPECIALTY" title="D2C brands are where we do our deepest work." copy="Storefronts, checkout, retention, and the operations behind them—engineered to convert and scale. Alongside commerce, we build AI, SaaS, and restaurant ordering systems for ambitious teams." />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {orderedProjects.map(({ title, category, sector, problem, solution, highlights, technology }) => (
              <article className="case-card" key={title}>
                <div className="case-visual has-photo"><Image src={workImages[title].src} alt={workImages[title].alt} fill sizes="(max-width: 1024px) 100vw, 380px" /><span>CLIENT PROJECT</span><strong>{sector}</strong></div>
                <p className="eyebrow">{category}</p>
                <h3>{title}</h3>
                <p><strong>Problem:</strong> {problem}</p>
                <p><strong>Solution:</strong> {solution}</p>
                {highlights && (
                  <ul className="case-highlights">
                    {highlights.map(h => <li key={h}><Check className="size-4 shrink-0" aria-hidden="true" />{h}</li>)}
                  </ul>
                )}
                <p className="case-tech"><strong>Technology:</strong> {technology}</p>
              </article>
            ))}
          </div>
        </section>

        <CTA />
      </main>
    </SiteShell>
  )
}
