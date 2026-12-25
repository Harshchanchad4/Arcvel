import Link from 'next/link'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { AboutAnimatedSections } from '@/components/about-animated'
import { pageMetadata } from '@/lib/metadata'
import { images, industryImages } from '@/lib/images'

export const metadata = pageMetadata(
  'About Arcvel: Commerce and Software Engineering',
  'Meet the senior engineers behind Arcvel’s Shopify storefronts, CRM platforms, and custom software. Work with us on a project or add engineers to your team.',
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
        <section className="section shell about-expertise">
          <SectionHeading title="Explore our work and services" />
          <ul className="about-expertise-list">
            <li><Link href="/d2c">Shopify and D2C commerce</Link><p>Improve product discovery, checkout, and the systems that support repeat purchases.</p></li>
            <li><Link href="/industries/crm-development">CRM for manufacturers and D2C brands</Link><p>Connect customer records with enquiries, quotes, and service history.</p></li>
            <li><Link href="/work">Selected client projects</Link><p>See what teams asked us to solve and how we approached the build.</p></li>
          </ul>
        </section>
        <CTA title="What would you like to improve?" copy="Tell us where customers or your team are getting stuck. An engineer will help you identify a starting point." action={{ label: 'Start a project', href: '/contact' }} />
      </main>
    </SiteShell>
  )
}
