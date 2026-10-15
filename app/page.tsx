import Link from 'next/link'
import { SiteShell } from '@/components/site'
import { ContactForm } from '@/components/contact-form'
import { Mail } from 'lucide-react'
import { Faq } from '@/components/faq'
import { HomeCapabilities, type HomeCapability } from '@/components/home-capabilities'
import { HomeIndustries } from '@/components/home-industries'
import { HomeFlow } from '@/components/home-flow'
import { HeroVideo } from '@/components/hero-video'
import type { Differentiator } from '@/components/home-differentiators'
import { HomeWork } from '@/components/home-work'
import { projects } from '@/lib/work'
import { serviceFaqs } from '@/lib/site-data'

// What we build, starting with the storefront, each tied back to what it means for a D2C brand.
const capabilities: HomeCapability[] = [
  { name: 'D2C storefronts', title: 'A storefront built for how your category sells.', copy: 'Fashion, beauty, food, wellness, home, electronics, jewellery, or kids: each sells differently. We build the features your shoppers expect, on Shopify, Strapi, Fynd, or a custom stack.', examples: ['Size guides and lookbooks for fashion', 'Routine quizzes and refills for beauty', 'Subscribe-and-save for food and wellness', 'Configurators and AR for home and electronics'], href: '/d2c', cta: 'How we work with D2C brands' },
  { name: 'AI agents & automation', title: 'AI agents that take routine work off your team.', copy: 'Support, merchandising, and operations agents on OpenAI, Anthropic, or open models, with evals, guardrails, and a person in control.', examples: ['Order-status and returns support', 'Product Q&A grounded in your catalogue', 'Catalogue tagging and enrichment', 'Copilots for CX and ops teams'], href: '/solutions/ai-automation', cta: 'Explore AI agents' },
  { name: 'Web software & APIs', title: 'The software behind the store.', copy: 'Custom platforms, internal tools, and the APIs that connect your commerce stack to the rest of the business.', examples: ['Headless storefronts on Next.js', 'OMS, ERP, and 3PL integrations', 'Admin panels and internal tools', 'B2B and wholesale portals'], href: '/solutions/software-engineering', cta: 'Explore software engineering' },
  { name: 'Mobile apps', title: 'An app your best customers open every week.', copy: 'iOS and Android apps, cross-platform or native, connected to your store, payments, and notifications.', examples: ['Shopping apps synced with your store', 'Push notifications and app-only offers', 'Loyalty and rewards in the app', 'App Store and Play Store release'], href: '/solutions/mobile', cta: 'Explore mobile apps' },
  { name: 'Cloud & DevOps', title: 'Infrastructure that holds up on sale day.', copy: 'Cloud setup, deploy pipelines, and monitoring built around your product, so traffic spikes and releases stay uneventful.', examples: ['Autoscaling for launches and sales', 'CI/CD so releases are routine', 'Alerts before customers notice', 'Security hardening and cost control'], href: '/solutions/cloud-devops', cta: 'Explore cloud & DevOps' },
  { name: 'Data & analytics', title: 'One trusted view of revenue, retention, and stock.', copy: 'Pipelines and dashboards that bring store, marketing, and operations data together into numbers your team agrees on.', examples: ['Store, ads, and ops data in one place', 'Cohort, LTV, and repeat-rate dashboards', 'Inventory and demand reporting', 'Data quality checks'], href: '/services#capabilities', cta: 'Explore data & analytics' },
  { name: 'Dedicated engineers', title: 'Senior engineers who join your team.', copy: 'Vetted engineers who work in your tools, rituals, and hours, from a single specialist to a small pod.', examples: ['Shopify and storefront developers', 'React, Node.js, and Python engineers', 'Single engineers or small pods', 'Long-term team extension'], href: '/recruitment', cta: 'Hire developers' },
]

const platforms = 'E-commerce platforms (Shopify, Fynd, Strapi, BigCommerce), Next.js, Strapi, Node.js, Python, OpenAI and Anthropic models, and AWS.'



// Why teams pick us. Each title keys a photo in lib/images.ts.
// Shown along the bottom of the project-flow panel: what holds at every stage.
const differentiators: Differentiator[] = [
  { icon: 'senior', title: 'Senior engineers only', copy: 'No juniors, no account managers in between.' },
  { icon: 'd2c', title: 'We know D2C', copy: 'Shopify, Fynd, checkout, and the numbers you watch.' },
  { icon: 'team', title: 'One team, end to end', copy: 'Store, backend, apps, AI, and infrastructure.' },
  { icon: 'ai', title: 'AI in how we build', copy: 'Routine work moves faster; seniors take the hard parts.' },
]

// The questions buyers ask first; full list lives on /services.
const faqs = [2, 3, 4, 1].map(i => serviceFaqs[i])

const enter = (i: number) => ({ '--i': i } as React.CSSProperties)

export default function Home() {
  return (
    <SiteShell>
      <main className="home">
        <section className="hv" aria-labelledby="hero-title">
          <HeroVideo />
          <div className="shell hv-inner">
            <div className="hv-main">
              <p className="hv-eyebrow enter" style={enter(0)}>E-commerce &middot; AI agents &middot; Custom software</p>
              <h1 id="hero-title" className="enter" style={enter(1)}>The engineering partner for D2C brands and product teams.</h1>
              <p className="hv-lede enter" style={enter(2)}>We design, build, and run e-commerce storefronts, AI agents, and web platforms. Hand us a project, or add senior engineers to your team.</p>
              <div className="hv-actions enter" style={enter(3)}>
                <Link href="/contact" className="hv-btn hv-btn-primary">Start a project</Link>
                <Link href="/work" className="hv-btn hv-btn-ghost">See our work</Link>
              </div>
            </div>
            <p className="hv-stack enter" style={enter(4)}><span>We build on</span>{platforms}</p>
          </div>
        </section>

        <section className="hw-section shell" id="capabilities">
          <div className="hw-head">
            <h2>Everything your brand runs on</h2>
            <p>One senior team builds the store and everything around it: AI, apps, integrations, infrastructure, and data.</p>
          </div>
          <HomeCapabilities items={capabilities} />
        </section>

        <section className="home-industries" id="industries">
          <div className="shell">
            <HomeIndustries head={
              <div className="hi-head">
                <p className="hi-eyebrow">/ Industries</p>
                <h2>Where we go deep.</h2>
                <p>Every industry has its own rules, systems, and numbers that matter. We bring that context to the first call, so you don&apos;t spend weeks explaining it.</p>
              </div>
            } />
          </div>
        </section>

        <section className="hw-section shell">
          <div className="hw-head">
            <h2>Recent work</h2>
            <p>Client names stay private. We are happy to walk you through any of these on a call.</p>
          </div>
          <HomeWork projects={projects} />
        </section>

        <section className="hw-section shell">
          <div className="hf-head">
            <h2>From first call to working software. <span>No surprises along the way.</span></h2>
            <p>You commit to nothing until you have a plan in writing. After that you see working software every week or two, and you always know what happens next.</p>
          </div>
          <HomeFlow promises={differentiators} />
        </section>

        <section className="hw-section shell hw-faq">
          <div className="hw-faq-side">
            <h2>Questions we hear first</h2>
            <p>Something else on your mind? Email <a href="mailto:business@arcvel.tech">business@arcvel.tech</a> or read <Link href="/services">more answers</Link>.</p>
          </div>
          <Faq items={faqs} />
        </section>

        <section className="home-brief" id="contact" aria-labelledby="home-brief-title">
          <div className="shell home-brief-grid">
            <div className="home-brief-intro">
              <p className="home-brief-eyebrow">Start a conversation</p>
              <h2 id="home-brief-title">Tell us what you&apos;re building.</h2>
              <p>A few lines is enough. You&apos;ll hear back from an engineer, not a salesperson.</p>
              <ul className="home-brief-promises">
                <li>A reply within one business day</li>
                <li>An honest answer on whether we&apos;re the right fit</li>
                <li>A written plan before you commit to anything</li>
              </ul>
              <a href="mailto:business@arcvel.tech" className="home-brief-mail"><Mail aria-hidden="true" />business@arcvel.tech</a>
              <Link href="/contact" className="home-brief-full">Prefer the detailed brief? Use the full form</Link>
            </div>
            <div className="home-brief-card"><ContactForm compact /></div>
          </div>
        </section>
      </main>
    </SiteShell>
  )
}
