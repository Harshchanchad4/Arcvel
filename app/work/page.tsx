import Image from 'next/image'
import { Check } from 'lucide-react'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { pageMetadata } from '@/lib/metadata'
import { workImages } from '@/lib/images'

export const metadata = pageMetadata('Software Development Case Studies & Work', 'The D2C, AI, SaaS, and mobile systems Arcvel builds for ambitious teams—the problems, the approach, and the stack behind each engagement.', '/work')

// Projects rendered on the Work page. D2C is our specialty, so those
// projects always render first — the sort below keeps them ahead regardless of
// the order entries are authored in. All entries are client work; client
// names stay private.
type Project = {
  title: string
  category: string
  sector: string
  problem: string
  solution: string
  highlights?: string[]
  technology: string
}

const projects: Project[] = [
  {
    title: 'Shopify Store for a Clothing Brand',
    category: 'D2C',
    sector: 'Apparel · Shopify',
    problem: 'A slow theme and unclear sizing across a large catalogue.',
    solution: 'A custom Shopify theme built for fit, speed, and easy merchandising.',
    highlights: ['Colour swatches and size guides', 'Faster mobile pages and quicker checkout', 'Sections the team edits without a developer'],
    technology: 'Shopify · Liquid · JavaScript',
  },
  {
    title: 'Headless Shopify + Strapi for a Skincare Brand',
    category: 'D2C',
    sector: 'Skincare · Headless',
    problem: 'A theme that couldn’t carry ingredient and routine content.',
    solution: 'A Next.js storefront: Shopify for commerce, Strapi for content.',
    highlights: ['Ingredient and routine pages in Strapi', 'Bundles and cross-sells to lift order value', 'Fast, statically generated pages'],
    technology: 'Next.js · Shopify · Strapi',
  },
  {
    title: 'Retail Operations Integration',
    category: 'D2C',
    sector: 'Omnichannel retail',
    problem: 'Stock and orders drifting across store, ERP, and POS.',
    solution: 'Near real-time sync with one source of truth per record.',
    highlights: ['Inventory and order sync', 'Alerts for failed syncs', 'Reconciliation reports'],
    technology: 'Node.js · Webhooks · PostgreSQL · AWS',
  },
  {
    title: 'AI Operations Platform',
    category: 'AI & Automation',
    sector: 'Operations · AI agents',
    problem: 'Ops teams losing hours to repetitive triage, data entry, and follow-ups.',
    solution: 'AI agents that handle the routine steps and hand edge cases to a person.',
    highlights: ['Email and document intake with data extraction', 'Agents that act through your existing tools', 'Human review for higher-risk actions'],
    technology: 'LLMs · RAG · Python · APIs',
  },
  {
    title: 'Scalable SaaS Platform',
    category: 'SaaS',
    sector: 'B2B SaaS',
    problem: 'An early codebase straining under new customers and features.',
    solution: 'A multi-tenant architecture that scales with every new account.',
    highlights: ['Tenant isolation, roles, and SSO', 'Billing and an admin console', 'CI/CD with automated tests'],
    technology: 'React · TypeScript · Node.js · PostgreSQL',
  },
  {
    title: 'Ordering Platform for a Multi-Restaurant Chain',
    category: 'Food & Hospitality',
    sector: 'Restaurants · Food delivery',
    problem: 'Delivery-app orders on separate tablets, with menus out of sync across outlets.',
    solution: 'One ordering platform that brings every channel into a single kitchen flow.',
    highlights: ['Food delivery platform orders merged into one queue', 'Central menu, pricing, and stock per outlet', 'Sales and order reporting by outlet'],
    technology: 'Next.js · Node.js · PostgreSQL · Webhooks',
  },
]

// D2C first; everything else keeps its authored order (stable sort).
const orderedProjects = [...projects].sort((a, b) => Number(b.category === 'D2C') - Number(a.category === 'D2C'))

export default function Work() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="OUR WORK"
          title="The software systems we build, and how we build them."
          copy="Selected client projects—the problem, the approach, and the stack. Want to see work relevant to yours? Ask for a walkthrough on an intro call."
          primary={{ label: 'Start a Project', href: '/contact' }}
          secondary={{ label: 'See engagements', href: '#work' }}
          trust={['Senior engineers', 'Any stack', 'Idea → production']}
        >
          <p className="svc-panel-label">Where our clients work</p>
          <ul className="svc-panel-list">
            <li><span className="svc-panel-idx">01</span> D2C &amp; e-commerce brands</li>
            <li><span className="svc-panel-idx">02</span> AI &amp; agentic automation</li>
            <li><span className="svc-panel-idx">03</span> SaaS &amp; platform builds</li>
            <li><span className="svc-panel-idx">04</span> Restaurants &amp; food delivery</li>
          </ul>
        </SplitHero>

        <section id="work" className="section shell">
          <SectionHeading eyebrow="OUR SPECIALTY" title="D2C brands are where we do our deepest work." copy="Storefronts, checkout, retention, and the operations behind them—engineered to convert and scale. Alongside commerce, we build AI, SaaS, and restaurant ordering systems for ambitious teams." />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {orderedProjects.map(({ title, category, sector, problem, solution, highlights, technology }) => (
              <article className="case-card" key={title}>
                <div className="case-visual has-photo"><Image src={workImages[title].src} alt={workImages[title].alt} fill sizes="(max-width: 1024px) 100vw, 380px" /><span>CLIENT PROJECT</span><strong>{sector}</strong></div>
                <p className="eyebrow">{category}</p>
                <h3>{title}</h3>
                <p><strong>Problem:</strong> {problem}</p>
                <p><strong>Solution:</strong> {solution}</p>
                {highlights && (
                  <ul className="case-highlights">
                    {highlights.map(h => <li key={h}><Check className="size-4 shrink-0" aria-hidden="true" />{h}</li>)}
                  </ul>
                )}
                <p className="case-tech"><strong>Technology:</strong> {technology}</p>
              </article>
            ))}
          </div>
        </section>

        <CTA />
      </main>
    </SiteShell>
  )
}
