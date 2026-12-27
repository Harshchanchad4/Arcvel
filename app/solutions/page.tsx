import { pageMetadata } from '@/lib/metadata'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SolutionStack, SplitHero } from '@/components/motion-sections'
import { pillars } from '@/lib/site-data'
import { solutionExtras } from '@/lib/solutions'

export const metadata = pageMetadata('AI Agent, Software, Mobile & Cloud Solutions', 'AI agent development, custom software and API development, mobile app development, and cloud & DevOps services from a senior engineering team.', '/solutions')

export default function Solutions() {
  return (
    <SiteShell>
      <main className="solution-theme">
        <SplitHero
          eyebrow="SOLUTIONS"
          title="AI, software, mobile, and cloud engineering."
          copy="Four areas we build in, usually combined on one project. We start from the outcome you need, then pick the architecture and stack that fit it."
          primary={{ label: 'Start a project', href: '/contact' }}
          secondary={{ label: 'See the four areas', href: '#solutions' }}
        />

        <section id="solutions" className="section shell">
          <SectionHeading title="Solution areas" />
          <SolutionStack
            items={pillars.map(p => {
              const slug = p.href.split('/').pop() ?? ''
              const heroImage = solutionExtras[slug]?.heroImage
              return {
                tab: p.tab,
                title: p.title,
                copy: p.copy,
                points: p.points,
                cta: { label: `Explore ${p.tab}`, href: p.href },
                image: heroImage ? { src: heroImage.src, alt: heroImage.alt } : undefined,
              }
            })}
            label="Solution areas"
          />
        </section>

        <CTA />
      </main>
    </SiteShell>
  )
}
