import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { WorkShowcase } from '@/components/work-showcase'
import { pageMetadata } from '@/lib/metadata'
import { projects } from '@/lib/work'

export const metadata = pageMetadata('Software Development Case Studies & Work', 'The D2C, AI, SaaS, and mobile systems arcvel builds for ambitious teams—the problems, the approach, and the stack behind each engagement.', '/work')

// D2C first; everything else keeps its authored order (stable sort).
const orderedProjects = [...projects].sort((a, b) => Number(b.category === 'D2C') - Number(a.category === 'D2C'))

export default function Work() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="OUR WORK"
          title="Client work: storefronts, AI agents, and platforms."
          copy="Selected projects: the outcome, the challenge, and what we built. Each case study walks interactively through our six-stage delivery cycle—discovery, scope gathering, solutioning, rapid development, DevOps live site ownership, and ongoing maintenance as their sole tech partner. Client names stay private; ask on a call and we will walk you through the ones closest to your work."
          primary={{ label: 'Start a project', href: '/contact' }}
          secondary={{ label: 'See projects', href: '#work' }}
        />

        <section id="work" className="section shell">
          <SectionHeading title="Projects" copy="Filter by domain or preview how each engagement moved from discovery through development, DevOps, and ongoing maintenance as sole tech partner." />
          <WorkShowcase projects={orderedProjects} />
        </section>

        <CTA />
      </main>
    </SiteShell>
  )
}
