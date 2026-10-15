import { CTA, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { pageMetadata } from '@/lib/metadata'
import Image from 'next/image'
import Link from 'next/link'
import { images } from '@/lib/images'

export const metadata = pageMetadata('About Us: Senior Software & AI Engineering Team', 'A senior engineering team building Shopify storefronts, AI agents, and web platforms for D2C brands and product companies, as projects or embedded engineers.', '/about')

// Three short facts under the team photo.
const whoFacts = [
  ['Every layer', 'Frontend, backend, mobile, AI, data, and DevOps in one team.'],
  ['AI in the work', 'Faster research, prototyping, review, and testing. Judgment stays with people.'],
  ['E-commerce first', 'Shopify, Fynd, and custom headless commerce are our home ground.'],
]

// Every engagement, step by step, from first call to after launch.
const method = [
  { title: 'Problem first', copy: 'Business goals before tech.' },
  { title: 'Plans in writing', copy: 'Scope, timeline, and cost upfront.' },
  { title: 'Built with you', copy: 'In your tools, decided together.' },
  { title: 'Security built in', copy: 'Planned from day one.' },
  { title: 'Risks planned for', copy: 'Flagged early, handled early.' },
  { title: 'You own everything', copy: 'Code, IP, and data are yours.' },
  { title: 'Better after launch', copy: 'Measure, then improve.' },
]

// How small, senior teams keep clients informed.
const standards = [
  ['Clear milestones', 'You always know what ships next and when.'],
  ['Direct line to engineers', 'You talk to the people writing the code, not a go-between.'],
  ['Risks raised early', 'We flag technical risks before they affect your timeline.'],
  ['Regular demos', 'Working software you can click through, not slide decks.'],
  ['Decisions in writing', 'Key technical choices are documented so nothing gets lost.'],
  ['Honest progress', 'Updates say what is done, what is late, and why.'],
]

const enter = (i: number) => ({ '--i': i } as React.CSSProperties)

export default function About() {
  return (
    <SiteShell>
      <main>
        <section className="about-story shell" aria-labelledby="about-story-title">
          <p className="about-story-eyebrow enter" style={enter(0)}>About</p>
          <h2 id="about-story-title" className="enter" style={enter(1)}>Senior engineers building the software D2C brands and product teams run on.</h2>
          <div className="about-story-lead enter" style={enter(2)}>
            <p>Arcvel designs, builds, and runs Shopify storefronts, AI agents, and web platforms. Hand us a project, or add our engineers to your team.</p>
            <p>E-commerce is where we go deepest, from storefront and checkout to the AI and systems behind them.</p>
          </div>
        </section>

        <SplitHero
          eyebrow="ABOUT ARCVEL"
          title="A senior engineering team for D2C brands and product companies."
          copy="Arcvel builds Shopify storefronts, AI agents, and web platforms. Clients hand us whole projects, or add our engineers to their own teams. Either way, the people doing the work are senior and use AI tools throughout."
          primary={{ label: 'Start a project', href: '/contact' }}
          secondary={{ label: 'How we work', href: '#method' }}
        />

        <section id="who-we-are" className="section shell about-who">
          <div className="about-who-head">
            <p className="about-who-eyebrow">Who we are</p>
            <h2>A senior team covering every layer of the product, using AI where it helps.</h2>
            <p className="about-who-copy">Clients hand us whole projects or add our engineers to their teams. Either way, the people doing the work are senior, and you talk to them directly.</p>
          </div>
          <ul className="about-who-facts">
            {whoFacts.map(([title, copy]) => (
              <li key={title}><h3>{title}</h3><p>{copy}</p></li>
            ))}
          </ul>
          <figure className="about-who-photo">
            <Image src={images.teamPlanning.src} alt={images.teamPlanning.alt} fill sizes="(max-width: 900px) 100vw, 800px" />
          </figure>
        </section>

        <section id="method" className="about-method">
          <div className="shell">
            <div className="about-method-head">
              <h2>How we work</h2>
              <p>No complicated playbooks or hidden processes. Seven steps we follow on every project, whether it is a storefront, an AI agent, or a platform rebuild.</p>
            </div>
            <ol className="about-method-list" tabIndex={0} aria-label="How we work, seven steps">
              {method.map(({ title, copy }, i) => (
                <li key={title} className="reveal">
                  <span className="about-method-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="communication" className="shell about-values">
          <div className="about-values-panel">
            <div className="about-values-side">
              <h2>Small teams empowered to create big impact.</h2>
              <p>Every project runs on a small team of senior engineers who own the result, and who never leave you guessing.</p>
              <Link href="/careers" className="button-secondary about-values-cta inline-flex min-h-12 items-center rounded-sm px-5 py-3">Join our team</Link>
              <div className="about-values-photo"><Image src={images.teamCafe.src} alt={images.teamCafe.alt} fill sizes="(max-width: 900px) 100vw, 440px" /></div>
            </div>
            <ol className="about-values-list">
              {standards.map(([title, copy], i) => (
                <li key={title} className="reveal">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CTA />
      </main>
    </SiteShell>
  )
}
