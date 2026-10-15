import Link from 'next/link'
import { SiteShell } from '@/components/site'
import { ContactForm } from '@/components/contact-form'
import { Mail } from 'lucide-react'
import { Faq } from '@/components/faq'
import { HomeCategories, type HomeCategory } from '@/components/home-categories'
import { HomeCapabilities, type HomeCapability } from '@/components/home-capabilities'
import { HomeIndustries } from '@/components/home-industries'
import { HomeFlow } from '@/components/home-flow'
import { HeroVideo } from '@/components/hero-video'
import { HomeDifferentiators, type Differentiator } from '@/components/home-differentiators'
import { HomeWork } from '@/components/home-work'
import { projects } from '@/lib/work'
import { serviceFaqs } from '@/lib/site-data'

// D2C categories we build for. `need` is what that category's shoppers care about;
// `builds` are the features that answer it.
const categories: HomeCategory[] = [
  { name: 'Fashion & Apparel', need: 'Fit and returns decide the margin.', builds: ['Size and fit guides', 'Shoppable lookbooks', 'Returns and exchanges'] },
  { name: 'Beauty & Skincare', need: 'Shoppers buy routines, not single products.', builds: ['Routine builders and quizzes', 'Subscriptions and refills', 'Ingredient and how-to pages'] },
  { name: 'Food & Beverage', need: 'Freshness and repeat orders drive the business.', builds: ['Subscribe-and-save', 'Delivery slots and pincode checks', 'COD to prepaid nudges'] },
  { name: 'Health & Wellness', need: 'Trust comes before the first order.', builds: ['Product-finder quizzes', 'Refill reminders', 'Label and ingredient detail'] },
  { name: 'Home & Living', need: 'Big, considered buys with tricky delivery.', builds: ['Configurators for size and finish', '3D and AR previews', 'Freight and install scheduling'] },
  { name: 'Electronics & Gadgets', need: 'Specs and after-sales win the comparison.', builds: ['Spec comparison and filters', 'Warranty registration', 'EMI and financing at checkout'] },
  { name: 'Jewellery & Accessories', need: 'High-value orders need confidence at every step.', builds: ['Customisation and engraving', 'Live metal-rate pricing', 'Insured shipping and tracking'] },
  { name: 'Baby & Kids', need: 'Needs change every few months.', builds: ['Age-stage recommendations', 'Bundles and gift registries', 'Reorder reminders'] },
]

// Everything beyond the storefront, each tied back to what it means for a D2C brand.
const capabilities: HomeCapability[] = [
  { name: 'AI agents & automation', title: 'AI agents that take routine work off your team.', copy: 'Support, merchandising, and operations agents on OpenAI, Anthropic, or open models, with evals, guardrails, and a person in control.', examples: ['Order-status and returns support', 'Product Q&A grounded in your catalogue', 'Catalogue tagging and enrichment', 'Copilots for CX and ops teams'], href: '/solutions/ai-automation', cta: 'Explore AI agents' },
  { name: 'Web software & APIs', title: 'The software behind the store.', copy: 'Custom platforms, internal tools, and the APIs that connect your commerce stack to the rest of the business.', examples: ['Headless storefronts on Next.js', 'OMS, ERP, and 3PL integrations', 'Admin panels and internal tools', 'B2B and wholesale portals'], href: '/solutions/software-engineering', cta: 'Explore software engineering' },
  { name: 'Mobile apps', title: 'An app your best customers open every week.', copy: 'iOS and Android apps, cross-platform or native, connected to your store, payments, and notifications.', examples: ['Shopping apps synced with your store', 'Push notifications and app-only offers', 'Loyalty and rewards in the app', 'App Store and Play Store release'], href: '/solutions/mobile', cta: 'Explore mobile apps' },
  { name: 'Cloud & DevOps', title: 'Infrastructure that holds up on sale day.', copy: 'Cloud setup, deploy pipelines, and monitoring built around your product, so traffic spikes and releases stay uneventful.', examples: ['Autoscaling for launches and sales', 'CI/CD so releases are routine', 'Alerts before customers notice', 'Security hardening and cost control'], href: '/solutions/cloud-devops', cta: 'Explore cloud & DevOps' },
  { name: 'Data & analytics', title: 'One trusted view of revenue, retention, and stock.', copy: 'Pipelines and dashboards that bring store, marketing, and operations data together into numbers your team agrees on.', examples: ['Store, ads, and ops data in one place', 'Cohort, LTV, and repeat-rate dashboards', 'Inventory and demand reporting', 'Data quality checks'], href: '/services#capabilities', cta: 'Explore data & analytics' },
  { name: 'Dedicated engineers', title: 'Senior engineers who join your team.', copy: 'Vetted engineers who work in your tools, rituals, and hours, from a single specialist to a small pod.', examples: ['Shopify and storefront developers', 'React, Node.js, and Python engineers', 'Single engineers or small pods', 'Long-term team extension'], href: '/recruitment', cta: 'Hire developers' },
]

const platforms = 'Shopify, Fynd, Next.js, Strapi, Node.js, Python, OpenAI and Anthropic models, and AWS.'



// Why teams pick us. Each title keys a photo in lib/images.ts.
const differentiators: Differentiator[] = [
  { title: 'Senior engineers only', copy: 'Everyone on your project has shipped production systems. No juniors learning on your budget, and no account managers between you and the people writing the code.' },
  { title: 'We know D2C', copy: 'Most of our work is e-commerce. We already know Shopify, Fynd, checkout, and the numbers D2C teams watch every week: conversion, order value, repeat rate, and RTO.' },
  { title: 'One team, end to end', copy: 'Storefront, backend, apps, AI, and infrastructure under one team. Nothing gets lost between vendors, and one group owns the result.' },
  { title: 'AI in how we build', copy: 'We use AI tools across design, code, and testing, so routine work moves faster and senior time goes to the hard problems.' },
  { title: 'Plans in writing', copy: 'Scope, team, timeline, and a cost range, in writing, before you commit. Changes are agreed before they are built, so the invoice has no surprises.' },
  { title: 'Inside your team’s rhythm', copy: 'We work in your Slack, Jira, and GitHub, overlap your working hours, and show you working software every week or two.' },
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
            <p className="hv-eyebrow enter" style={enter(0)}>Shopify &middot; AI agents &middot; Custom software</p>
            <h1 id="hero-title" className="enter" style={enter(1)}>The engineering partner for D2C brands and product teams.</h1>
            <p className="hv-lede enter" style={enter(2)}>We design, build, and run Shopify storefronts, AI agents, and web platforms. Hand us a project, or add senior engineers to your team.</p>
            <div className="hv-actions enter" style={enter(3)}>
              <Link href="/contact" className="hv-btn hv-btn-primary">Start a project</Link>
              <Link href="/work" className="hv-btn hv-btn-ghost">See our work</Link>
            </div>
            <p className="hv-stack enter" style={enter(4)}><span>We build on</span>{platforms}</p>
          </div>
        </section>

        <section className="hw-section shell" id="categories">
          <div className="hw-head">
            <h2>Built for every D2C category</h2>
            <p>Each category sells differently. We build the storefront features your shoppers expect, on Shopify, Strapi, Fynd, or a custom stack. <Link href="/d2c" className="hw-inline-link">How we work with D2C brands</Link></p>
          </div>
          <HomeCategories categories={categories} />
        </section>

        <section className="hw-section shell" id="capabilities">
          <div className="hw-head">
            <h2>Beyond the storefront</h2>
            <p>The same senior team builds what sits around the store: AI, apps, integrations, infrastructure, and data.</p>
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
          <HomeDifferentiators items={differentiators} />
        </section>

        <section className="hw-section shell">
          <div className="hf-head">
            <h2>From first call to working software. <span>No surprises along the way.</span></h2>
            <p>You commit to nothing until you have a plan in writing. After that you see working software every week or two, and you always know what happens next.</p>
          </div>
          <HomeFlow />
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
