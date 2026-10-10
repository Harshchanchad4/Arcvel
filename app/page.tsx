import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SectionHeading, SiteShell } from '@/components/site'
import { Pillars } from '@/components/pillars'
import { Watermark } from '@/components/watermark'
import { industryLinks, pillars, d2cPlatforms } from '@/lib/site-data'
import { projects } from '@/lib/work'

const CONTACT_EMAIL = 'business@arcvel.tech'

// The two ways clients work with us, shown right under the hero.
const ways = [
  {
    title: 'Hand us a project',
    copy: 'Storefronts, AI agents, web platforms, and the cloud behind them. We scope it, build it, and ship it, with one senior team accountable from start to finish.',
    link: { label: 'Start a project', href: '/contact' },
  },
  {
    title: 'Add engineers to your team',
    copy: 'Our engineers join your standups, use your tools, and keep hours that overlap with yours. You get the same people for as long as you need them.',
    link: { label: 'How we vet engineers', href: '/recruitment#verification' },
  },
]

// A few projects from /work, picked to show the range: commerce, AI, and ops.
const featured = ['Headless Shopify + Strapi for a Skincare Brand', 'AI Operations Platform', 'Retail Operations Integration']
  .map(title => projects.find(p => p.title === title))
  .filter(p => p !== undefined)

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="home-hero shell">
          <h1 className="enter" style={{ '--i': 0 } as React.CSSProperties}>Senior engineers for D2C brands and product teams.</h1>
          <p className="home-hero-lede enter" style={{ '--i': 1 } as React.CSSProperties}>
            Arcvel builds Shopify and headless storefronts, AI agents, and web platforms. Give us a project to deliver end to end, or bring our engineers into your team.
          </p>
          <div className="home-hero-actions enter" style={{ '--i': 2 } as React.CSSProperties}>
            <Link href="/contact" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Start a project <ArrowUpRight className="ml-2 size-4 shrink-0" /></Link>
            <Link href="/recruitment" className="home-text-link">Hire engineers <ArrowRight className="size-4" /></Link>
          </div>
        </section>

        <section className="shell home-ways" aria-label="Ways to work with us">
          {ways.map(w => (
            <div className="home-way" key={w.title}>
              <h2>{w.title}</h2>
              <p>{w.copy}</p>
              <Link href={w.link.href} className="home-text-link">{w.link.label} <ArrowRight className="size-4" /></Link>
            </div>
          ))}
        </section>

        <section className="section shell">
          <SectionHeading title="Recent work" copy="A few of our client projects. Client names stay private; we're happy to walk you through any of them on a call." action={{ label: 'All projects', href: '/work' }} />
          <ol className="home-work">
            {featured.map(p => (
              <li key={p.title}>
                <p className="home-work-sector">{p.sector}</p>
                <div>
                  <h3>{p.title}</h3>
                  <p className="home-work-problem">{p.problem}</p>
                  <p>{p.solution}</p>
                </div>
                <p className="home-work-tech">{p.technology}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section shell home-band">
          <SectionHeading title="What we build" copy="Most projects combine more than one of these. Pick the closest and we'll take it from there." action={{ label: 'All services', href: '/services' }} />
          <Pillars items={pillars} />
        </section>

        <section className="section shell">
          <SectionHeading title="E-commerce is where we go deepest." copy="We work on Shopify, Fynd, and custom builds, and we know the numbers D2C teams care about: conversion, order value, RTO, and repeat rate." action={{ label: 'D2C work', href: '/d2c' }} />
          <div className="home-columns">
            {d2cPlatforms.map(p => (
              <div key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.copy}</p>
                <Link href={p.href} className="home-text-link">{p.cta} <ArrowRight className="size-4" /></Link>
              </div>
            ))}
          </div>
        </section>

        <section className="section shell">
          <SectionHeading title="Other industries we know" action={{ label: 'All industries', href: '/industries' }} />
          <ul className="home-industries">
            {industryLinks.filter(item => item.href !== '/d2c').map(item => (
              <li key={item.title}>
                <Link href={item.href}>
                  <span>{item.title}</span>
                  <small>{item.copy}</small>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="home-contact">
          <Watermark />
          <div className="shell home-contact-inner">
            <div>
              <h2>Tell us what you&apos;re working on.</h2>
              <p>A few lines about the project or the role you need to fill is enough. You&apos;ll hear back from an engineer, not a salesperson.</p>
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
