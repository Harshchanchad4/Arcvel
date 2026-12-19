import Link from 'next/link'
import { SiteShell } from '@/components/site'
import { HomeCapabilities, type HomeCapability } from '@/components/home-capabilities'
import { HomeIndustries } from '@/components/home-industries'
import { HomeFlow } from '@/components/home-flow'
import { HeroVideo } from '@/components/hero-video'
import { HomeWork } from '@/components/home-work'
import { TechMarquee } from '@/components/tech-marquee'
import { projects } from '@/lib/work'

// What we build, starting with the storefront, each tied back to what it means for a D2C brand.
const capabilities: HomeCapability[] = [
  { name: 'D2C storefronts', title: 'A storefront built for how your category sells.', copy: 'Fashion, beauty, food, wellness, home, electronics, jewellery, or kids: each sells differently. We build the features your shoppers expect, on Shopify, Strapi, Fynd, or a custom stack.', examples: ['Size guides and lookbooks for fashion', 'Routine quizzes and refills for beauty', 'Subscribe-and-save for food and wellness', 'Configurators and AR for home and electronics'], href: '/d2c', cta: 'How we work with D2C brands' },
  { name: 'CRM & connected systems', title: 'Make the customer journey work beyond checkout.', copy: 'We connect storefront, CRM, service, and operations data so teams can improve retention and act on a clearer view of the customer.', examples: ['Customer data and CRM integrations', 'Lifecycle and service workflows', 'OMS, ERP, and 3PL connections', 'Reporting across sales and operations'], href: '/solutions/software-engineering', cta: 'Explore connected systems', visual: 'customer-journey' },
  { name: 'AI agents & automation', title: 'Take repetitive work off the team.', copy: 'Where automation has a clear job, we build agents for support, merchandising, and operations with guardrails and people in control.', examples: ['Order-status and returns support', 'Product Q&A grounded in your catalogue', 'Catalogue tagging and enrichment', 'Copilots for CX and ops teams'], href: '/solutions/ai-automation', cta: 'Explore AI agents' },
  { name: 'Manufacturing websites & platforms', title: 'Make complex products easier to buy.', copy: 'For manufacturers, we build websites and platforms that help buyers find the right product, understand its specifications, and take the next step with confidence.', examples: ['Product and specification libraries', 'Dealer or partner portals', 'Quote and enquiry flows', 'Connections to internal systems'], href: '/solutions/software-engineering', cta: 'Explore custom platforms', visual: 'manufacturing-journey' },
  { name: 'Mobile apps', title: 'An app your best customers open every week.', copy: 'iOS and Android apps, cross-platform or native, connected to your store, payments, and notifications.', examples: ['Shopping apps synced with your store', 'Push notifications and app-only offers', 'Loyalty and rewards in the app', 'App Store and Play Store release'], href: '/solutions/mobile', cta: 'Explore mobile apps' },
  { name: 'Cloud & DevOps', title: 'Infrastructure that holds up on sale day.', copy: 'Cloud setup, deploy pipelines, and monitoring built around your product, so traffic spikes and releases stay uneventful.', examples: ['Autoscaling for launches and sales', 'CI/CD so releases are routine', 'Alerts before customers notice', 'Security hardening and cost control'], href: '/solutions/cloud-devops', cta: 'Explore cloud & DevOps' },
  { name: 'Data & analytics', title: 'One trusted view of revenue, retention, and stock.', copy: 'Pipelines and dashboards that bring store, marketing, and operations data together into numbers your team agrees on.', examples: ['Store, ads, and ops data in one place', 'Cohort, LTV, and repeat-rate dashboards', 'Inventory and demand reporting', 'Data quality checks'], href: '/services#capabilities', cta: 'Explore data & analytics' },
  { name: 'Dedicated engineers', title: 'Senior engineers who join your team.', copy: 'Vetted engineers who work in your tools, rituals, and hours, from a single specialist to a small pod.', examples: ['Shopify and storefront developers', 'React, Node.js, and Python engineers', 'Single engineers or small pods', 'Long-term team extension'], href: '/recruitment', cta: 'Hire developers' },
]

const platforms = 'E-commerce platforms (Shopify, Fynd, Strapi, BigCommerce), Next.js, Strapi, Node.js, Python, OpenAI and Anthropic models, and AWS.'



const enter = (i: number) => ({ '--i': i } as React.CSSProperties)

export default function Home() {
  return (
    <SiteShell>
      <main className="home">
        <section className="hv" aria-labelledby="hero-title">
          <HeroVideo />
          <div className="shell hv-inner">
            <div className="hv-main">
              <p className="hv-eyebrow enter" style={enter(0)}>D2C commerce &middot; CRM &middot; custom platforms</p>
              <h1 id="hero-title" className="enter" style={enter(1)}>D2C storefronts and CRM built around how customers buy.</h1>
              <p className="hv-lede enter" style={enter(2)}>We help D2C brands improve storefronts and customer journeys, and build custom websites for manufacturers. We start with the business goal, advise on what should change, then design and engineer the solution.</p>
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
            <h2>What should work better?</h2>
            <p>Conversion, retention, service, and clearer buying journeys shape our recommendations. The technology follows the business need.</p>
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

        <TechMarquee />

        <section className="hw-work-section" aria-label="Recent work">
          <HomeWork projects={projects} />
        </section>

        <section className="hw-section shell">
          <div className="hf-head">
            <h2>Where growth gets stuck.</h2>
            <p>A better digital experience starts with a specific problem. Here is the judgment we bring before recommending a build.</p>
          </div>
          <HomeFlow />
        </section>

      </main>
    </SiteShell>
  )
}
