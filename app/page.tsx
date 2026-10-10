import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SectionHeading, SiteShell } from '@/components/site'
import { Watermark } from '@/components/watermark'
import { projects } from '@/lib/work'

const CONTACT_EMAIL = 'business@arcvel.tech'

// What we do, one tile per service line.
const services = [
  { title: 'Shopify & D2C commerce', copy: 'Themes, apps, checkout, and headless storefronts on Shopify, Fynd, or custom.', href: '/d2c' },
  { title: 'AI agents & automation', copy: 'Agents and copilots that do routine work, with a person in control.', href: '/solutions/ai-automation' },
  { title: 'Web software & APIs', copy: 'SaaS platforms, internal tools, and the backends behind them.', href: '/solutions/software-engineering' },
  { title: 'Mobile apps', copy: 'iOS and Android apps, cross-platform or native, through to release.', href: '/solutions/mobile' },
  { title: 'Cloud & DevOps', copy: 'Infrastructure, deploy pipelines, and monitoring that keep you shipping.', href: '/solutions/cloud-devops' },
  { title: 'Dedicated engineers', copy: 'Vetted engineers who join your team, tools, and working hours.', href: '/recruitment' },
]

// A few projects from /work, picked to show the range: commerce, AI, and ops.
const featured = ['Headless Shopify + Strapi for a Skincare Brand', 'AI Operations Platform', 'Retail Operations Integration']
  .map(title => projects.find(p => p.title === title))
  .filter(p => p !== undefined)

// Why clients pick us, kept to three concrete points.
const reasons = [
  { title: 'Senior engineers only', copy: 'Everyone on your project has shipped production systems. No juniors learning on your budget, and no account managers in between.' },
  { title: 'AI in how we build', copy: 'We use AI tools across design, code, and testing, so routine work moves faster and senior time goes to the hard problems.' },
  { title: 'We know D2C', copy: 'Most of our work is e-commerce. We already know Shopify, Fynd, checkout, and the numbers D2C teams watch every week.' },
]

const steps = [
  { title: 'Talk to an engineer', copy: 'Tell us what you need. We ask questions and tell you honestly if we are the right fit.' },
  { title: 'Get a written plan', copy: 'Scope, team, timeline, and a cost range, in writing, before you commit to anything.' },
  { title: 'Start building', copy: 'Work starts in short cycles. You see working software every week or two.' },
]

const enter = (i: number) => ({ '--i': i } as React.CSSProperties)

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="home-hero shell">
          <h1 className="enter" style={enter(0)}>The engineering partner for D2C brands and product teams.</h1>
          <p className="home-hero-lede enter" style={enter(1)}>
            We design, build, and run Shopify storefronts, AI agents, and web platforms. Hand us a project, or add our engineers to your team.
          </p>
          <div className="home-hero-actions enter" style={enter(2)}>
            <Link href="/contact" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Start a project <ArrowUpRight className="ml-2 size-4 shrink-0" /></Link>
            <Link href="/recruitment" className="home-text-link">Hire engineers <ArrowRight className="size-4" /></Link>
          </div>
        </section>

        <section className="section shell home-services-section">
          <SectionHeading title="What we do" action={{ label: 'All services', href: '/services' }} />
          <div className="home-services">
            {services.map(s => (
              <Link href={s.href} className="home-service reveal" key={s.title}>
                <h3>{s.title} <ArrowUpRight className="home-service-arrow size-4" aria-hidden="true" /></h3>
                <p>{s.copy}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="section shell">
          <SectionHeading title="Selected work" copy="Client names stay private. We are happy to walk you through any of these on a call." action={{ label: 'All projects', href: '/work' }} />
          <div className="home-cases">
            {featured.map(p => (
              <article className="home-case reveal" key={p.title}>
                <p className="home-case-sector">{p.sector}</p>
                <h3>{p.title}</h3>
                <dl>
                  <div><dt>Problem</dt><dd>{p.problem}</dd></div>
                  <div><dt>What we built</dt><dd>{p.solution}</dd></div>
                </dl>
                <p className="home-case-tech">{p.technology}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section shell">
          <SectionHeading title="Why Arcvel" action={{ label: 'About us', href: '/about' }} />
          <div className="home-reasons">
            {reasons.map(r => (
              <div className="home-reason reveal" key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section home-process">
          <div className="shell">
            <SectionHeading title="How it works" />
            <ol className="home-steps">
              {steps.map((st, i) => (
                <li key={st.title} className="reveal">
                  <span className="home-step-num">{i + 1}</span>
                  <h3>{st.title}</h3>
                  <p>{st.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="home-contact">
          <Watermark />
          <div className="shell home-contact-inner reveal">
            <div>
              <h2>Tell us what you&apos;re working on.</h2>
              <p>A few lines is enough. You&apos;ll hear back from an engineer, not a salesperson.</p>
            </div>
            <div className="home-contact-actions">
              <Link href="/contact" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Start a conversation <ArrowUpRight className="ml-2 size-4 shrink-0" /></Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className="home-text-link">{CONTACT_EMAIL}</a>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  )
}
