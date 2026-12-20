import Image from 'next/image'
import Link from 'next/link'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { pageMetadata } from '@/lib/metadata'
import { workImages } from '@/lib/images'
import { projects } from '@/lib/work'
import { caseStudies } from '@/lib/case-studies'

export const metadata = pageMetadata('Software Development Case Studies & Work', 'Explore Arcvel’s commerce, AI operations, and restaurant projects, plus a logistics-integrated fashion CRM concept.', '/work')

// D2C first; everything else keeps its authored order (stable sort).
const orderedProjects = [...projects].sort((a, b) => Number(b.category === 'D2C') - Number(a.category === 'D2C'))

export default function Work() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="OUR WORK"
          title="Work across commerce, CRM, and operations."
          copy="Explore delivered projects and a proposed fashion CRM. Each story shows the business problem, the approach, and the outcomes that matter."
          primary={{ label: 'Start a project', href: '/contact' }}
          secondary={{ label: 'See projects', href: '#work' }}
        />

        <section id="work" className="section shell">
          <SectionHeading title="Projects" copy="Storefronts, retail integrations, fashion CRM, AI operations, and restaurant ordering." />
          <div className="work-list">
            {orderedProjects.map(({ slug, title, category, sector, problem, solution, result, highlights, technology, metric, quote, proposed }) => (
              <article className="work-row reveal" key={title}>
                {/* The image repeats the title link, so it's skipped by keyboard and screen readers. */}
                {caseStudies[slug]
                  ? <Link href={`/work/${slug}`} className="work-media" tabIndex={-1} aria-hidden="true"><Image src={workImages[title].thumbnailSrc ?? workImages[title].src} alt="" fill sizes="(max-width: 900px) 100vw, 560px" /></Link>
                  : <div className="work-media"><Image src={workImages[title].thumbnailSrc ?? workImages[title].src} alt={workImages[title].alt} fill sizes="(max-width: 900px) 100vw, 560px" /></div>}
                <div className="work-body">
                  <p className="work-meta">{proposed && 'MVP concept · '}{category} · {sector}</p>
                  <h3>{caseStudies[slug] ? <Link href={`/work/${slug}`}>{title}</Link> : title}</h3>
                  {metric && <p className="work-metric"><strong>{metric.value}</strong> {metric.label}</p>}
                  <p className="work-result">{result}</p>
                  <dl className="work-details">
                    <div><dt>The challenge</dt><dd>{problem}</dd></div>
                    <div>
                      <dt>{proposed ? 'Proposed build' : 'What we built'}</dt>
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
                  <ul className="work-stack" aria-label={proposed ? 'Planned integrations' : 'Technology'}>{technology.split(' · ').map(t => <li key={t}>{t}</li>)}</ul>
                  {caseStudies[slug] && <Link href={`/work/${slug}`} className="card-link work-read">{proposed ? 'Explore the MVP' : 'Read the case study'}</Link>}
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
