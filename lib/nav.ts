// Site menu structure, built from the same content the pages render so the two never drift.
// Top level → groups (left column / second mobile layer) → links (third layer).
import { serviceLinks, serviceDetails, solutionLinks, industryLinks, industryData, d2cPillars, d2cPlatforms, recruitmentRoles } from '@/lib/site-data'
import { solutionData } from '@/lib/solutions'

export type NavLink = { label: string; href: string }
export type NavGroup = NavLink & { links: NavLink[]; copy?: string }
export type NavPromo = { eyebrow: string; title: string; copy: string; cta: NavLink }
export type NavItem = NavLink & { groups?: NavGroup[]; quick?: NavLink[]; promo?: NavPromo }

const slugOf = (href: string) => href.split('/').pop() ?? ''

// A service with its own /solutions page is a solution, so it is listed once, under Solutions.
// Backend & API work is part of Software Engineering, so its extra points join that group.
const backend = serviceLinks.find(s => s.title === 'Backend & API Engineering')

const services: NavGroup[] = serviceLinks
  .filter(s => !s.href && s !== backend)
  .map(s => {
    // Services with a deep-dive row on /services link straight to it.
    const id = serviceDetails.find(d => d.title === s.title)?.id ?? 'capabilities'
    const href = `/services#${id}`
    return { label: s.title, href, links: s.points.map(p => ({ label: p, href })) }
  })

// D2C is an industry, so it lives under Industries only.
const solutions: NavGroup[] = solutionLinks.map(s => {
  const href = s.href
  const items = solutionData[slugOf(href)]?.items ?? []
  const extra = href === '/solutions/software-engineering' ? (backend?.points ?? []).filter(p => !/integration/i.test(p)) : []
  return { label: s.title, href, links: [...items, ...extra].map(label => ({ label, href: `${href}#capabilities` })) }
})

const platforms: NavGroup[] = d2cPlatforms.map(p => ({ label: p.title, href: p.href, links: p.points.map(label => ({ label, href: p.href })) }))

const industries: NavGroup[] = industryLinks.map(i => {
  if (i.href === '/d2c') return { label: i.title, href: i.href, links: d2cPillars.map(p => ({ label: p.tab, href: p.href })) }
  const items = industryData[slugOf(i.href)]?.items ?? []
  return { label: i.title, href: i.href, links: items.map(label => ({ label, href: `${i.href}#build` })) }
})

const roles: NavGroup[] = recruitmentRoles.map(([label, list]) => ({
  label, href: '/recruitment#roles', links: list.map(r => ({ label: r, href: '/recruitment#roles' })),
}))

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
  {
    label: 'About', href: '/about',
    groups: [
      { label: 'About Arcvel', href: '/about', copy: 'Who we are, what we build, and the senior team behind it.', links: [] },
      { label: 'How we work', href: '/about#method', copy: 'From understanding the problem to shipping and supporting it.', links: [] },
      { label: 'Start your career with us', href: '/careers', copy: 'Open roles for engineers who want real ownership.', links: [] },
    ],
    promo: { eyebrow: 'Work with us', title: 'Engineers, not account managers', copy: 'Tell us what you are building and you will hear back from an engineer.', cta: talk },
  },
  { label: 'Work', href: '/work' },
]
