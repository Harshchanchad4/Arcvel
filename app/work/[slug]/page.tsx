import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { CTA, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { CaseStudyCycle } from '@/components/case-study-cycle'
import { CaseStudyRail } from '@/components/case-study-rail'
import { DevOpsStage, DevStage, DiscoveryStage, ScopeStage, SolutioningStage, TechPartnerStage } from '@/components/case-study-stages'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/metadata'
import { caseStudies, caseStudyStages } from '@/lib/case-studies'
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

const stages = caseStudyStages.map(s => ({ id: s.id, name: s.name }))

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  const story = caseStudies[slug]
  if (!project || !story) notFound()
  const image = workImages[project.title]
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
        <SplitHero
          title={project.title}
          copy={project.result}
          primary={{ label: 'Start a similar project', href: '/contact' }}
          secondary={{ label: 'Explore the 6-stage build', href: '#delivery-cycle' }}
        >
          <figure className="sol-hero-photo"><Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 900px) 100vw, 560px" /></figure>
          <dl className="cs-facts">
            <div><dt>Sector</dt><dd>{project.category} · {project.sector}</dd></div>
            <div><dt>Built with</dt><dd><ul className="work-stack">{project.technology.split(' · ').map(t => <li key={t}>{t}</li>)}</ul></dd></div>
          </dl>
        </SplitHero>

        <CaseStudyCycle story={story} projectTitle={project.title} />

        <div className="cs shell">
          <CaseStudyRail stages={stages} />

          <div className="cs-body">
            <DiscoveryStage data={story.discovery} />
            <ScopeStage data={story.scopeGathering} />
            <SolutioningStage data={story.solutioningTeam} />
            <DevStage data={story.devTeam} />
            <DevOpsStage data={story.devopsTeam} project={project} />
            <TechPartnerStage data={story.techPartner} />
          </div>
        </div>

        {related.length > 0 && (
          <section className="section shell cs-related">
            <div className="cs-related-head">
              <h2>More projects built with this cycle</h2>
              <Link href="/work" className="card-link">See all work <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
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
