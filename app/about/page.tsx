import { CTA, SiteShell } from '@/components/site'
import { pageMetadata } from '@/lib/metadata'
import Image from 'next/image'
import Link from 'next/link'
import { images, industryImages } from '@/lib/images'

export const metadata = pageMetadata('About Us: Senior Software & AI Engineering Team', 'A senior engineering team building Shopify storefronts, AI agents, and web platforms for D2C brands and product companies, as projects or embedded engineers.', '/about')

// Ways clients work with us, shown under the intro.
const intro = [
  ['Whole projects', 'Hand us the build, from scope to launch and beyond.'],
  ['Embedded engineers', 'Add senior engineers to your own team and tools.'],
  ['E-commerce depth', 'Storefront and checkout, plus the AI and systems behind them.'],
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
        <section className="about-intro shell" aria-labelledby="about-intro-title">
          <div className="about-intro-grid">
            <div className="about-intro-copy">
              <p className="about-intro-eyebrow enter" style={enter(0)}>About Arcvel</p>
              <h1 id="about-intro-title" className="enter" style={enter(1)}>Senior engineers for D2C and product teams.</h1>
              <p className="about-intro-lead enter" style={enter(2)}>Arcvel designs, builds, and runs Shopify storefronts, AI agents, and web platforms. The people doing the work are senior and use AI tools throughout.</p>
              <div className="about-intro-cta enter" style={enter(3)}>
                <Link href="/contact" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Start a project</Link>
                <Link href="#method" className="button-secondary inline-flex min-h-12 items-center rounded-sm px-5 py-3">How we work</Link>
              </div>
            </div>
            <figure className="about-intro-photo enter" style={enter(2)}>
              <Image src={industryImages['/industries/saas-startups'].src} alt={industryImages['/industries/saas-startups'].alt} fill priority sizes="(max-width: 900px) 100vw, 640px" />
            </figure>
          </div>
          <ul className="about-intro-facts enter" style={enter(4)} aria-label="How clients work with us">
            {intro.map(([title, copy], i) => (
              <li key={title}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h2>{title}</h2>
                <p>{copy}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="who-we-are" className="shell about-who" aria-label="Who we are and why us">
          <div className="about-who-col">
            <p className="about-who-eyebrow">Who we are</p>
            <h2>Who we are</h2>
            <p className="about-who-copy">A senior team covering frontend, backend, mobile, AI, data, and DevOps. Clients hand us whole projects or add our engineers to their teams, and you talk to the people doing the work.</p>
            <figure className="about-who-photo">
              <Image src={images.teamPlanning.src} alt={images.teamPlanning.alt} fill sizes="(max-width: 900px) 50vw, 600px" />
            </figure>
          </div>
          <div className="about-who-col about-who-col--offset">
            <p className="about-who-eyebrow">Why us</p>
            <h2>Why us</h2>
            <p className="about-who-copy">E-commerce is our home ground: Shopify, Fynd, and custom headless commerce. We use AI for faster research, prototyping, review, and testing, while judgment stays with people.</p>
            <figure className="about-who-photo">
              <Image src={images.engineersPairing.src} alt={images.engineersPairing.alt} fill sizes="(max-width: 900px) 50vw, 600px" />
            </figure>
          </div>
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
