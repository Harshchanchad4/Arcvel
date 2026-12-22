import { CTA, SiteShell } from '@/components/site'
import { AboutAnimatedSections } from '@/components/about-animated'
import { pageMetadata } from '@/lib/metadata'
import { images, industryImages } from '@/lib/images'

export const metadata = pageMetadata(
  'About Us: Senior Software & AI Engineering Team',
  'A senior engineering team building Shopify storefronts, AI agents, and web platforms for D2C brands and product companies, as projects or embedded engineers.',
  '/about'
)

const intro: [string, string][] = [
  ['Whole projects', 'Hand us the build, from scope to launch and beyond.'],
  ['Embedded engineers', 'Add senior engineers to your own team and tools.'],
  ['E-commerce depth', 'Storefront and checkout, plus the AI and systems behind them.'],
]

const method = [
  { title: 'Problem first', copy: 'Business goals before tech.' },
  { title: 'Plans in writing', copy: 'Scope, timeline, and cost upfront.' },
  { title: 'Built with you', copy: 'In your tools, decided together.' },
  { title: 'Security built in', copy: 'Planned from day one.' },
  { title: 'Risks planned for', copy: 'Flagged early, handled early.' },
  { title: 'You own everything', copy: 'Code, IP, and data are yours.' },
  { title: 'Better after launch', copy: 'Measure, then improve.' },
]

const standards: [string, string][] = [
  ['Clear milestones', 'You always know what ships next and when.'],
  ['Direct line to engineers', 'You talk to the people writing the code, not a go-between.'],
  ['Risks raised early', 'We flag technical risks before they affect your timeline.'],
  ['Regular demos', 'Working software you can click through, not slide decks.'],
  ['Decisions in writing', 'Key technical choices are documented so nothing gets lost.'],
  ['Honest progress', 'Updates say what is done, what is late, and why.'],
]

export default function About() {
  return (
    <SiteShell>
      <main className="about-theme">
        <AboutAnimatedSections
          intro={intro}
          method={method}
          standards={standards}
          images={{
            saas: industryImages['/industries/saas-startups'],
            teamPlanning: images.teamPlanning,
            engineersPairing: images.engineersPairing,
            teamCafe: images.teamCafe,
          }}
        />
        <CTA />
      </main>
    </SiteShell>
  )
}
