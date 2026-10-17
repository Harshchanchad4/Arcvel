import Image from 'next/image'
import Link from 'next/link'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { pageMetadata } from '@/lib/metadata'
import { workImages } from '@/lib/images'
import { projects } from '@/lib/work'
import { caseStudies } from '@/lib/case-studies'

export const metadata = pageMetadata('Software Development Case Studies & Work', 'The D2C, AI, SaaS, and mobile systems Arcvel builds for ambitious teams—the problems, the approach, and the stack behind each engagement.', '/work')

// D2C first; everything else keeps its authored order (stable sort).
const orderedProjects = [...projects].sort((a, b) => Number(b.category === 'D2C') - Number(a.category === 'D2C'))

export default function Work() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="OUR WORK"
          title="Client work: storefronts, AI agents, and platforms."
          copy="Selected projects: the outcome, the challenge, and what we built. Each case study walks through discovery, our proposal, the build, handover, and results. Client names stay private; ask on a call and we will walk you through the ones closest to your work."
          primary={{ label: 'Start a project', href: '/contact' }}
          secondary={{ label: 'See projects', href: '#work' }}
        />

        <section id="work" className="section shell">
          <SectionHeading title="Projects" copy="D2C and e-commerce first, then AI, SaaS, and restaurant ordering systems." />
          <div className="work-list">
            {orderedProjects.map(({ slug, title, category, sector, problem, solution, result, highlights, technology, metric, quote }) => (
              <article className="work-row reveal" key={title}>
                {/* The image repeats the title link, so it's skipped by keyboard and screen readers. */}
                {caseStudies[slug]
                  ? <Link href={`/work/${slug}`} className="work-media" tabIndex={-1} aria-hidden="true"><Image src={workImages[title].src} alt="" fill sizes="(max-width: 900px) 100vw, 560px" /></Link>
                  : <div className="work-media"><Image src={workImages[title].src} alt={workImages[title].alt} fill sizes="(max-width: 900px) 100vw, 560px" /></div>}
                <div className="work-body">
                  <p className="work-meta">{category} · {sector}</p>
                  <h3>{caseStudies[slug] ? <Link href={`/work/${slug}`}>{title}</Link> : title}</h3>
                  {metric && <p className="work-metric"><strong>{metric.value}</strong> {metric.label}</p>}
                  <p className="work-result">{result}</p>
                  <dl className="work-details">
                    <div><dt>The challenge</dt><dd>{problem}</dd></div>
                    <div>
                      <dt>What we built</dt>
                      <dd>
                        {solution}
                        {highlights && <ul>{highlights.map(h => <li key={h}>{h}</li>)}</ul>}
                      </dd>
                    </div>
                  </dl>
                  {quote && (
                    <figure className="work-quote">
                      <blockquote>“{quote.text}”</blockquote>
                      <figcaption>{quote.by}</figcaption>
                    </figure>
                  )}
                  <ul className="work-stack" aria-label="Technology">{technology.split(' · ').map(t => <li key={t}>{t}</li>)}</ul>
                  {caseStudies[slug] && <Link href={`/work/${slug}`} className="card-link work-read">Read the case study</Link>}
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
