// Site menu structure, built from the same content the pages render so the two never drift.
// Top level → groups (second layer). Only Solutions goes a layer deeper: its links lead to real
// pages. Services and Hire Developers are plain links; their pages already lay out the options.
import { solutionLinks, industryLinks } from '@/lib/site-data'
import { solutionData } from '@/lib/solutions'

export type NavLink = { label: string; href: string }
export type NavGroup = NavLink & { links: NavLink[] }
export type NavPromo = { eyebrow: string; title: string; copy: string; cta: NavLink }
export type NavItem = NavLink & { groups?: NavGroup[]; quick?: NavLink[]; promo?: NavPromo }

const slugOf = (href: string) => href.split('/').pop() ?? ''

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

// D2C is an industry, so it lives under Industries only.
const solutions: NavGroup[] = solutionLinks.map(s => {
  const href = s.href
  const items = solutionData[slugOf(href)]?.items ?? []
  const extra = href === '/solutions/software-engineering' ? ['Data modeling', 'Event-driven systems', 'Auth & observability'] : []
  return { label: s.title, href, links: [...items, ...extra].map(label => ({ label: short[label] ?? label, href: `${href}#capabilities` })) }
})

const industries: NavGroup[] = industryLinks.map(i => ({ label: i.title, href: i.href, links: [] }))

const talk: NavLink = { label: 'Talk to an engineer', href: '/contact' }

export const navItems: NavItem[] = [
  { label: 'Services', href: '/services' },
  {
    label: 'Solutions', href: '/solutions', groups: solutions,
    quick: [{ label: 'All solutions', href: '/solutions' }],
    promo: { eyebrow: 'AI-native', title: 'Agents that ship to production', copy: 'Evals, guardrails, and logging come with every build, so you can trust it beyond the demo.', cta: talk },
  },
  {
    label: 'Industries', href: '/industries', groups: industries,
    quick: [{ label: 'All industries', href: '/industries' }],
    promo: { eyebrow: 'Domain depth', title: 'We learn your business first', copy: 'Compliance, operations, and the metrics you care about shape the architecture from day one.', cta: talk },
  },
  { label: 'Hire Developers', href: '/recruitment' },
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/work' },
  { label: 'Insights', href: '/blogs' },
  { label: 'Careers', href: '/careers' },
]
