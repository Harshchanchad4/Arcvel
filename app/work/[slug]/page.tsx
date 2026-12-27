import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import { CTA, SiteShell } from '@/components/site'
import { CaseStudyRail } from '@/components/case-study-rail'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/metadata'
import { caseStudies, stageNames } from '@/lib/case-studies'
import { workImages } from '@/lib/images'
import { projects } from '@/lib/work'

// Only projects with a written story get a page.
export const dynamicParams = false

export async function generateStaticParams() {
  return projects.filter(p => caseStudies[p.slug]).map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const story = caseStudies[slug]
  if (!story) return {}
  return pageMetadata(story.seoTitle, story.seoDescription, `/work/${slug}`)
}

const stages = stageNames.map(name => ({ id: name.toLowerCase(), name }))

function StageHead({ index, title }: { index: number; title: string }) {
  return <header className="cs-stage-head"><p>{String(index + 1).padStart(2, '0')} · {stageNames[index]}</p><h2>{title}</h2></header>
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  const story = caseStudies[slug]
  if (!project || !story) notFound()
  const image = workImages[project.title]
  const proposed = project.proposed
  // Two more case studies, same category first.
  const related = projects
    .filter(p => p.slug !== slug && caseStudies[p.slug])
    .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category))
    .slice(0, 2)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: story.seoTitle,
    description: story.seoDescription,
    image: `https://arcvel.tech${image.src}`,
    author: { '@id': 'https://arcvel.tech/#organization' },
    publisher: { '@id': 'https://arcvel.tech/#organization' },
    mainEntityOfPage: `https://arcvel.tech/work/${slug}`,
    about: project.technology.split(' · '),
  }

  return (
    <SiteShell>
      <main>
        <section className={`case-hero case-hero-${slug} shell`} aria-labelledby="case-title">
          <Image className="case-hero-image" src={image.src} alt={image.alt} fill preload sizes="100vw" />
          <div className="case-hero-shade" aria-hidden="true" />
          <div className="case-hero-content">
            <p className="case-hero-kicker">{proposed && 'MVP concept · '}{project.category} · {project.sector}</p>
            <h1 id="case-title">{project.title}</h1>
            <p className="case-hero-copy">{project.result}</p>
            <div className="case-hero-actions">
              <Link href="/contact" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Start a similar project</Link>
              <Link href="#discover" className="case-hero-story">{proposed ? 'Explore the MVP' : 'Read the story'} <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </div>
          <dl className="case-hero-meta">
            <div><dt>{proposed ? 'Planned integrations' : 'Built with'}</dt><dd>{project.technology}</dd></div>
            <div><dt>Focus</dt><dd>{project.focus}</dd></div>
          </dl>
        </section>

        <div className="cs shell">
          <CaseStudyRail stages={stages} />

          <div className="cs-body">
            <section id="discover" className="cs-stage">
              <StageHead index={0} title={proposed ? 'Business context' : 'What the client needed'} />
              <p className="cs-lede">{story.discover.summary}</p>
              <div className="cs-cols">
                <div><h3>Requirements</h3><ul className="cs-checks">{story.discover.requirements.map(r => <li key={r}><Check aria-hidden="true" />{r}</li>)}</ul></div>
                <div><h3>Constraints</h3><ul className="cs-dashes">{story.discover.constraints.map(c => <li key={c}>{c}</li>)}</ul></div>
              </div>
            </section>

            <section id="pitch" className="cs-stage">
              <StageHead index={1} title={proposed ? 'Recommended approach' : 'What we proposed'} />
              <p className="cs-lede">{story.pitch.summary}</p>
              <h3>Options we weighed</h3>
              <ul className="cs-options">{story.pitch.options.map(o => (
                <li key={o.name} data-recommended={o.recommended ? '' : undefined}>
                  {o.recommended && <p className="cs-badge">Recommended</p>}
                  <strong>{o.name}</strong>
                  <p>{o.why}</p>
                </li>
              ))}</ul>
              <h3>{proposed ? 'Recommended scope' : 'What we agreed'}</h3>
              <ul className="cs-checks">{story.pitch.agreed.map(a => <li key={a}><Check aria-hidden="true" />{a}</li>)}</ul>
            </section>

            <section id="build" className="cs-stage">
              <StageHead index={2} title={proposed ? 'Proposed MVP modules' : 'How we built it'} />
              <p className="cs-lede">{story.build.summary}</p>
              <h3>{proposed ? 'Modules and workflows' : 'Every requirement, and what we built for it'}</h3>
              <table className="cs-map">
                <thead><tr><th scope="col">Requirement</th><th scope="col">{proposed ? 'Proposed implementation' : 'What we built'}</th></tr></thead>
                <tbody>{story.build.delivered.map(([need, solution]) => <tr key={need}><th scope="row">{need}</th><td>{solution}</td></tr>)}</tbody>
              </table>
              <h3>Platform and architecture</h3>
              <dl className="cs-arch">{story.build.architecture.map(([layer, detail]) => <div key={layer}><dt>{layer}</dt><dd>{detail}</dd></div>)}</dl>
            </section>

            <section id="handover" className="cs-stage">
              <StageHead index={3} title={proposed ? 'Pilot and rollout plan' : 'Launch and handover'} />
              <p className="cs-lede">{story.handover.summary}</p>
              <ol className="cs-steps">{story.handover.steps.map(s => <li key={s}>{s}</li>)}</ol>
            </section>

            <section id="outcome" className="cs-stage">
              <StageHead index={4} title={proposed ? 'What to measure' : 'The outcome'} />
              {project.metric && <p className="work-metric"><strong>{project.metric.value}</strong> {project.metric.label}</p>}
              <p className="cs-result">{project.result}</p>
              <p className="cs-lede">{story.outcome.summary}</p>
              <ul className="cs-checks">{story.outcome.changes.map(c => <li key={c}><Check aria-hidden="true" />{c}</li>)}</ul>
              {project.quote && (
                <figure className="work-quote">
                  <blockquote>“{project.quote.text}”</blockquote>
                  <figcaption>{project.quote.by}</figcaption>
                </figure>
              )}
            </section>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section shell cs-related">
            <h2>More case studies</h2>
            <ul>{related.map(p => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`}>
                  <span className="cs-related-media"><Image src={workImages[p.title].src} alt="" fill sizes="(max-width: 900px) 100vw, 600px" /></span>
                  <span className="work-meta">{p.category} · {p.sector}</span>
                  <strong>{p.title}</strong>
                  <span className="card-link">Read case study</span>
                </Link>
              </li>
            ))}</ul>
          </section>
        )}

        <CTA title="Have a project like this?" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([['Work', '/work'], [project.title, `/work/${slug}`]])) }} />
      </main>
    </SiteShell>
  )
}
