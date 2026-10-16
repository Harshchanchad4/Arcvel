// Site menu structure, built from the same content the pages render so the two never drift.
// Top level → groups (second layer). Only Solutions goes a layer deeper: its links lead to real
// pages, while every other group's points were just anchors back to the group's own section.
import { serviceLinks, serviceDetails, solutionLinks, industryLinks, d2cPlatforms, recruitmentRoles } from '@/lib/site-data'
import { solutionData } from '@/lib/solutions'

export type NavLink = { label: string; href: string }
export type NavGroup = NavLink & { links: NavLink[] }
export type NavPromo = { eyebrow: string; title: string; copy: string; cta: NavLink }
export type NavItem = NavLink & { groups?: NavGroup[]; quick?: NavLink[]; promo?: NavPromo }

const slugOf = (href: string) => href.split('/').pop() ?? ''

// A service with its own /solutions page is a solution, so it is listed once, under Solutions.
// Backend & API work is part of Software Engineering, so it is folded into that group below.
const backend = serviceLinks.find(s => s.title === 'Backend & API Engineering')

// Shorter menu labels for capabilities whose page wording runs long.
const short: Record<string, string> = {
  'RAG & retrieval pipelines': 'RAG pipelines',
  'AI copilots & assistants': 'AI copilots',
  'Document intelligence': 'Document AI',
  'Model fine-tuning': 'Fine-tuning',
  'Third-party integrations': 'Integrations',
  'Infrastructure automation': 'Infra automation',
  'Monitoring & observability': 'Observability',
  'Security & compliance': 'Security',
  'Zero-downtime deployment': 'Zero-downtime deploys',
}

const services: NavGroup[] = serviceLinks
  .filter(s => !s.href && s !== backend)
  .map(s => {
    // Services with a deep-dive row on /services link straight to it.
    const id = serviceDetails.find(d => d.title === s.title)?.id ?? 'capabilities'
    return { label: s.title, href: `/services#${id}`, links: [] }
  })

// D2C is an industry, so it lives under Industries only.
const solutions: NavGroup[] = solutionLinks.map(s => {
  const href = s.href
  const items = solutionData[slugOf(href)]?.items ?? []
  const extra = href === '/solutions/software-engineering' ? ['Data modeling', 'Event-driven systems', 'Auth & observability'] : []
  return { label: s.title, href, links: [...items, ...extra].map(label => ({ label: short[label] ?? label, href: `${href}#capabilities` })) }
})

const platforms: NavGroup[] = d2cPlatforms.map(p => ({ label: p.title, href: p.href, links: [] }))

const industries: NavGroup[] = industryLinks.map(i => ({ label: i.title, href: i.href, links: [] }))

const roles: NavGroup[] = recruitmentRoles.map(([label]) => ({ label, href: '/recruitment#roles', links: [] }))

const talk: NavLink = { label: 'Talk to an engineer', href: '/contact' }

export const navItems: NavItem[] = [
  {
    label: 'Services', href: '/services', groups: services,
    quick: [{ label: 'All services', href: '/services' }, { label: 'Tools we use', href: '/services#technology' }, { label: 'Ways to work with us', href: '/services#engagement' }],
    promo: { eyebrow: 'Senior engineers', title: 'From first scope to production', copy: 'One team owns product, frontend, backend, and deployment, so nothing gets lost between handoffs.', cta: talk },
  },
  {
    label: 'Solutions', href: '/solutions', groups: solutions,
    quick: [{ label: 'All solutions', href: '/solutions' }],
    promo: { eyebrow: 'AI-native', title: 'Agents that ship to production', copy: 'Evals, guardrails, and logging come with every build, so you can trust it beyond the demo.', cta: talk },
  },
  {
    label: 'Platforms', href: '/d2c#platforms', groups: platforms,
    quick: [{ label: 'All platforms', href: '/d2c#platforms' }],
    promo: { eyebrow: 'Platform-neutral', title: 'The right platform, not our favourite', copy: 'We recommend what fits your catalogue, channels, and stage, then build it to load fast and convert.', cta: talk },
  },
  {
    label: 'Industries', href: '/industries', groups: industries,
    quick: [{ label: 'All industries', href: '/industries' }],
    promo: { eyebrow: 'Domain depth', title: 'We learn your business first', copy: 'Compliance, operations, and the metrics you care about shape the architecture from day one.', cta: talk },
  },
  {
    label: 'Hire Developers', href: '/recruitment', groups: roles,
    quick: [{ label: 'Hire overview', href: '/recruitment' }, { label: 'Staffing models', href: '/recruitment#staffing-models' }],
    promo: { eyebrow: 'Vetted talent', title: 'Engineers who join your team', copy: 'Permanent, contract, or dedicated squads, screened by engineers on real work.', cta: { label: 'Start hiring', href: '/contact' } },
  },
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/work' },
]
