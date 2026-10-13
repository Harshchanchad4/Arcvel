import Link from 'next/link'
import { Check } from 'lucide-react'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/metadata'

type Solution = {
  title: string
  copy: string
  eyebrow: string
  seoTitle: string
  seoDescription: string
  items: string[]
  sections: [string, string][]
  outcomesTitle: string
  outcomesCopy: string
  outcomes: string[]
}

const data: Record<string, Solution> = {
  'ai-automation': {
    title: 'AI agent development for real business workflows.',
    copy: 'We build AI agents, copilots, and retrieval (RAG) systems on OpenAI, Anthropic, and open-source models. Each one ships with evals, guardrails, and logging, so you can trust it in production, not just in a demo.',
    eyebrow: 'AI AGENTS & AGENTIC AUTOMATION',
    seoTitle: 'AI Agent Development & Automation Services',
    seoDescription: 'AI agent development: production-grade multi-agent systems, RAG pipelines, and LLM copilots on OpenAI, Anthropic, and open models—with evals and guardrails.',
    items: ['Autonomous AI agents', 'Multi-agent systems', 'RAG & retrieval pipelines', 'AI copilots & assistants', 'MCP & tool-use', 'Function calling', 'Workflow automation', 'Document intelligence', 'Voice & chat agents', 'Model fine-tuning', 'Evals & guardrails', 'Agent observability'],
    sections: [
      ['What we build', 'Autonomous and multi-agent systems, copilots, retrieval pipelines, tool-using agents, and document workflows—engineered to fit the way your team already works.'],
      ['How we build agents', 'We map the workflow, define where autonomy helps, prototype against real data, then ship behind clear boundaries with tool-use, memory, and human-in-the-loop control.'],
      ['Models & tooling', 'OpenAI, Anthropic Claude, and open-source models via LangChain, LlamaIndex, and the Model Context Protocol (MCP)—chosen per task, with vector databases for retrieval.'],
      ['Reliability & safety', 'Every agent ships with evaluation suites, guardrails, permission boundaries, and observability—so you can trust what it does in production, not just in a demo.'],
    ],
    outcomesTitle: 'What you get from an AI agent engagement.',
    outcomesCopy: 'A production system, not a proof of concept, scoped around the workflow you actually need automated.',
    outcomes: ['A scoped agent architecture mapped to a real workflow, not a generic chatbot', 'Production deployment with logging, guardrails, and permission boundaries', 'An evaluation suite so you can measure accuracy and regressions over time', 'Human-in-the-loop controls for anything that shouldn’t run fully autonomous', 'Documentation your team can use to extend or hand off the system', 'A clear view of model, hosting, and inference cost before you commit'],
  },
  'software-engineering': {
    title: 'Custom software and API development that holds up as you grow.',
    copy: 'SaaS platforms, portals, internal tools, and the APIs behind them. One senior team covers product, frontend, backend, integrations, testing, and deployment.',
    eyebrow: 'SOFTWARE ENGINEERING',
    seoTitle: 'Custom Software & Web App Development',
    seoDescription: 'SaaS platforms, web applications, APIs, and backend systems built with React, Next.js, TypeScript, Node.js, and Python by a senior engineering team.',
    items: ['SaaS platforms', 'Web applications', 'Backend systems', 'APIs', 'Enterprise systems', 'Third-party integrations', 'Modernization', 'Testing & DevOps'],
    sections: [
      ['A full product view', 'We connect product intent to technical decisions so the system stays useful after the first release.'],
      ['Capabilities, not logo walls', 'React, Next.js, TypeScript, Node.js, Python, PostgreSQL, MongoDB, Redis, AWS, and Docker are tools we apply when they fit.'],
      ['Built for change', 'Clear boundaries, testing, documentation, and deployment practices make the next iteration easier.'],
    ],
    outcomesTitle: 'What you get from a software engagement.',
    outcomesCopy: 'A codebase you can keep building on, not a one-off delivery that quietly becomes technical debt.',
    outcomes: ['A working product milestone you can see and test early, not just at the end', 'Architecture decisions documented so the next engineer isn’t guessing', 'Automated tests around the logic that actually needs to stay correct', 'CI/CD so releases are routine, not risky events', 'Clean handoff: source, docs, and infrastructure access—no lock-in', 'A technical point of contact who can explain every decision made'],
  },
  mobile: {
    title: 'iOS and Android app development, from first build to the app stores.',
    copy: 'Cross-platform or native mobile apps, connected cleanly to your APIs, sign-in, and payments, and built so they stay easy to change as the product grows.',
    eyebrow: 'MOBILE ENGINEERING',
    seoTitle: 'Mobile App Development: iOS, Android & Flutter',
    seoDescription: 'React Native, Flutter, iOS, and Android app development with clean API integration, authentication, payments, and confident store deployment.',
    items: ['React Native', 'Flutter', 'iOS', 'Android', 'API integration', 'Authentication', 'Payments', 'Push notifications', 'Analytics', 'App deployment'],
    sections: [
      ['Experience and systems', 'We design the mobile surface and the APIs, auth, payments, notifications, and analytics it depends on.'],
      ['Cross-platform where it helps', 'React Native and Flutter can create speed and consistency; native technologies remain available when the product needs them.'],
      ['Release with confidence', 'Testing, observability, and store deployment are part of shipping—not an afterthought.'],
    ],
    outcomesTitle: 'What you get from a mobile engagement.',
    outcomesCopy: 'A shipped app in the store, backed by the APIs, sign-in, and payments it depends on.',
    outcomes: ['A native-feeling app built in React Native, Flutter, or fully native where it matters', 'Authentication, payments, and push notifications wired to real providers, not stubs', 'API and backend integration handled as part of the same engagement', 'App Store and Google Play submission managed end-to-end', 'Crash reporting and analytics in place before launch, not after an incident', 'A maintenance plan so OS updates don’t quietly break the app'],
  },
  'cloud-devops': {
    title: 'Cloud and DevOps services that make shipping safe and routine.',
    copy: 'Cloud architecture on AWS, GCP, or Azure, deployment pipelines, and monitoring, built around your product so releases are quick, safe, and repeatable.',
    eyebrow: 'CLOUD & DEVOPS',
    seoTitle: 'Cloud & DevOps Services: AWS, CI/CD, Kubernetes',
    seoDescription: 'Cloud and DevOps services: secure CI/CD pipelines, Terraform infrastructure, Kubernetes, monitoring, and scalable AWS and Azure architecture.',
    items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Infrastructure automation', 'Monitoring & observability', 'Security & compliance', 'Cost optimization', 'Zero-downtime deployment'],
    sections: [
      ['Delivery as a capability', 'Automated testing and deployment pipelines reduce the friction between a finished change and a useful release, so shipping becomes routine instead of risky.'],
      ['Infrastructure as code', 'Environments defined in Terraform or equivalent tooling so infrastructure is versioned, reviewable, and reproducible—not a snowflake server someone configured by hand.'],
      ['Operational clarity', 'Monitoring, centralized logging, alerting, and clear runbooks help your team understand what a system is doing in production before it becomes an incident.'],
      ['Scale deliberately', 'We choose the simplest infrastructure that meets current needs, sized to real usage, with a documented path to scale further when the product actually needs it.'],
    ],
    outcomesTitle: 'What you get from a cloud & DevOps engagement.',
    outcomesCopy: 'Infrastructure your team can operate with confidence, not a black box only one person understands.',
    outcomes: ['A CI/CD pipeline so deploys are routine, tested, and reversible', 'Infrastructure defined as code (Terraform or equivalent), not manual console changes', 'Centralized monitoring, logging, and alerting before something breaks in production', 'A security and access review across cloud accounts, secrets, and permissions', 'A cost breakdown of your current cloud spend with concrete optimization options', 'Runbooks and documentation your team can actually follow without you on call'],
  },
}

export async function generateStaticParams() {
  return Object.keys(data).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = data[slug]
  if (!item) return pageMetadata('Solutions', 'Arcvel solution capabilities and engineering services.', '/solutions/' + slug)
  return pageMetadata(item.seoTitle, item.seoDescription, '/solutions/' + slug)
}

export default async function SolutionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = data[slug] || data['software-engineering']
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: item.seoTitle,
    description: item.seoDescription,
    serviceType: item.seoTitle,
    provider: { '@type': 'Organization', name: 'Arcvel AI Solutions', url: 'https://arcvel.tech' },
    areaServed: 'Worldwide',
    url: `https://arcvel.tech/solutions/${slug}`,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: item.seoTitle,
      itemListElement: item.items.map(i => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i } })),
    },
  }
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow={item.eyebrow}
          title={item.title}
          copy={item.copy}
          primary={{ label: 'Discuss this capability', href: '/contact' }}
          secondary={{ label: 'See what we build', href: '#capabilities' }}
        >
          <p className="svc-panel-label">In this capability</p>
          <div className="tag-list">{item.items.map(i => <span key={i}>{i}</span>)}</div>
        </SplitHero>
        <section id="capabilities" className="section shell">
          <SectionHeading title="What we build and how" />
          <div className="home-services home-services-2">
            {item.sections.map(([title, copy]) => (
              <div className="home-service reveal" key={title}><h3>{title}</h3><p>{copy}</p></div>
            ))}
          </div>
        </section>
        <section className="section approach-section">
          <div className="shell pillars-panel">
            <div className="pillars-panel-main">
              <h2 className="solution-outcomes-title">{item.outcomesTitle}</h2>
              <p className="pillars-copy">{item.outcomesCopy}</p>
              <Link href="/contact" className="home-text-link">Talk to an engineer</Link>
            </div>
            <ul className="pillars-points">
              {item.outcomes.map(pt => (
                <li key={pt}><Check className="size-4 shrink-0" aria-hidden="true" /> {pt}</li>
              ))}
            </ul>
          </div>
        </section>
        <CTA />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([['Solutions', '/solutions'], [item.seoTitle, `/solutions/${slug}`]])) }} />
      </main>
    </SiteShell>
  )
}
