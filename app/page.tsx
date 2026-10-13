import Link from 'next/link'
import { CTA, SiteShell } from '@/components/site'
import { Faq } from '@/components/faq'
import { HomeServices, type HomeService } from '@/components/home-services'
import { HomeSteps } from '@/components/home-steps'
import { HomeWhy } from '@/components/home-why'
import { HomeWork } from '@/components/home-work'
import { projects } from '@/lib/work'
import { serviceFaqs } from '@/lib/site-data'

// What we do. `work` repeats the kinds of jobs named in each service's copy.
const services: HomeService[] = [
  { title: 'Shopify & D2C commerce', copy: 'Themes, apps, checkout, and headless storefronts on Shopify, Fynd, or custom.', work: ['Theme builds and redesigns', 'Custom apps', 'Checkout changes', 'Headless storefronts'], href: '/d2c' },
  { title: 'AI agents & automation', copy: 'Agents and copilots that do routine work, with a person in control.', work: ['Support and ops agents', 'Internal copilots', 'Document and data workflows'], href: '/solutions/ai-automation' },
  { title: 'Web software & APIs', copy: 'SaaS platforms, internal tools, and the backends behind them.', work: ['SaaS platforms', 'Internal tools', 'APIs and integrations'], href: '/solutions/software-engineering' },
  { title: 'Mobile apps', copy: 'iOS and Android apps, cross-platform or native, through to release.', work: ['Cross-platform apps', 'Native iOS and Android', 'App Store release'], href: '/solutions/mobile' },
  { title: 'Cloud & DevOps', copy: 'Infrastructure, deploy pipelines, and monitoring that keep you shipping.', work: ['Cloud infrastructure', 'Deploy pipelines', 'Monitoring and alerts'], href: '/solutions/cloud-devops' },
  { title: 'Dedicated engineers', copy: 'Vetted engineers who join your team, tools, and working hours.', work: ['Single engineers', 'Small pods', 'Long-term team extension'], href: '/recruitment' },
]

const platforms = 'Shopify, Fynd, Next.js, Strapi, Node.js, Python, OpenAI and Anthropic models, and AWS.'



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

// The questions buyers ask first; full list lives on /services.
const faqs = [2, 3, 4, 1].map(i => serviceFaqs[i])

const enter = (i: number) => ({ '--i': i } as React.CSSProperties)

export default function Home() {
  return (
    <SiteShell>
      <main className="home">
        <section className="hw-hero">
          <div className="shell">
            <h1 className="enter" style={enter(0)}>The engineering partner for D2C brands and product teams.</h1>
            <div className="hw-hero-foot enter" style={enter(1)}>
              <div>
                <p className="hw-hero-lede">We design, build, and run Shopify storefronts, AI agents, and web platforms. Hand us a project, or add our engineers to your team.</p>
                <div className="hw-hero-actions">
                  <Link href="/contact" className="hw-btn hw-btn-primary">Start a project</Link>
                  <Link href="/work" className="hw-btn hw-btn-ghost">See our work</Link>
                </div>
              </div>
              <p className="hw-hero-stack"><span>We build on</span>{platforms}</p>
            </div>
          </div>
        </section>

        <section className="hw-section shell">
          <div className="hw-head">
            <h2>What we build</h2>
            <p>Six kinds of work, one team of senior engineers. Start with one and add the others as you need them.</p>
          </div>
          <HomeServices services={services} />
        </section>

        <section className="hw-section shell">
          <div className="hw-head">
            <h2>Recent work</h2>
            <p>Client names stay private. We are happy to walk you through any of these on a call.</p>
          </div>
          <HomeWork projects={projects} />
        </section>

        <section className="hw-section shell">
          <HomeWhy reasons={reasons} />
        </section>

        <section className="hw-section shell">
          <div className="hw-head">
            <h2>From first call to working software</h2>
            <p>You commit to nothing until you have a plan in writing.</p>
          </div>
          <HomeSteps steps={steps} />
        </section>

        <section className="hw-section shell hw-faq">
          <div className="hw-faq-side">
            <h2>Questions we hear first</h2>
            <p>Something else on your mind? Email <a href="mailto:business@arcvel.tech">business@arcvel.tech</a> or read <Link href="/services">more answers</Link>.</p>
          </div>
          <Faq items={faqs} />
        </section>

        <CTA />
      </main>
    </SiteShell>
  )
}
