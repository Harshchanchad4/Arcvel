import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { WorkAnimatedList } from '@/components/work-animated-list'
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
      <main className="solution-theme work-theme">
        <SplitHero
          eyebrow="OUR WORK"
          title="Work across commerce, CRM, and operations."
          copy="Explore delivered projects and a proposed fashion CRM. Each story shows the business problem, the approach, and the outcomes that matter."
          primary={{ label: 'Start a project', href: '/contact' }}
          secondary={{ label: 'See projects', href: '#work' }}
        />

        <section id="work" className="section shell">
          <SectionHeading title="Projects" copy="Storefronts, retail integrations, fashion CRM, AI operations, and restaurant ordering." />
          <WorkAnimatedList
            items={orderedProjects.map((p) => ({
              ...p,
              imageSrc: workImages[p.title].thumbnailSrc ?? workImages[p.title].src,
              imageAlt: workImages[p.title].alt,
              hasCaseStudy: Boolean(caseStudies[p.slug]),
            }))}
          />
        </section>

        <CTA />
      </main>
    </SiteShell>
  )
}
