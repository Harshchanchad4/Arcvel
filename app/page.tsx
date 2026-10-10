import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SectionHeading, SiteShell } from '@/components/site'
import { Pillars } from '@/components/pillars'
import { Watermark } from '@/components/watermark'
import { pillars } from '@/lib/site-data'
import { projects } from '@/lib/work'
import { workImages } from '@/lib/images'

const CONTACT_EMAIL = 'business@arcvel.tech'

// How a project runs, start to finish.
const steps = [
  { title: 'Intro call', copy: 'You tell us the problem. We say so if we are not the right fit.' },
  { title: 'Written plan', copy: 'Scope, team, and a cost range in writing, before you commit.' },
  { title: 'Short build cycles', copy: 'Working software every week or two, not status reports.' },
  { title: 'Launch and hand over', copy: 'Tests, docs, and monitoring, so your team can run it.' },
]

// A few projects from /work, picked to show the range: commerce, AI, and ops.
const featured = ['Headless Shopify + Strapi for a Skincare Brand', 'AI Operations Platform', 'Retail Operations Integration']
  .map(title => projects.find(p => p.title === title))
  .filter(p => p !== undefined)

const enter = (i: number) => ({ '--i': i } as React.CSSProperties)

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="home-hero shell">
          <h1 className="enter" style={enter(0)}>Senior engineers for D2C brands and product teams.</h1>
          <p className="home-hero-lede enter" style={enter(1)}>
            We build Shopify and headless storefronts, AI agents, and web platforms. Hand us a project, or add our engineers to your team.
          </p>
          <div className="home-hero-actions enter" style={enter(2)}>
            <Link href="/contact" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Start a project <ArrowUpRight className="ml-2 size-4 shrink-0" /></Link>
            <Link href="/recruitment" className="home-text-link">Hire engineers <ArrowRight className="size-4" /></Link>
          </div>
        </section>

        <section className="shell home-work-section">
          <SectionHeading title="Recent work" action={{ label: 'All projects', href: '/work' }} />
          <div className="home-work">
            {featured.map(p => (
              <Link href="/work" className="home-work-card reveal" key={p.title}>
                <div className="home-work-img"><Image src={workImages[p.title].src} alt={workImages[p.title].alt} fill sizes="(max-width: 1000px) 100vw, 400px" /></div>
                <p className="home-work-sector">{p.sector}</p>
                <h3>{p.title} <ArrowUpRight className="home-work-arrow size-4" aria-hidden="true" /></h3>
                <p>{p.solution}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="section home-process">
          <div className="shell">
            <SectionHeading title="How a project runs" />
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

        <section className="section shell">
          <SectionHeading title="What we build" action={{ label: 'All services', href: '/services' }} />
          <Pillars items={pillars} />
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
