import { SolutionStack } from '@/components/motion-sections'
import type { ServiceDetail } from '@/lib/site-data'

// /services: one card per service without its own solution page, in the same stacking
// layout as the solution areas. The card leads with when to pick it, then what it covers.
export function ServiceDetails({ items }: { items: ServiceDetail[] }) {
  return (
    <SolutionStack
      label="Services"
      items={items.map(s => ({ id: s.id, tab: s.title, title: s.when, copy: s.copy, points: s.points, cta: { label: `Talk to us about ${s.title.toLowerCase()}`, href: '/contact' } }))}
    />
  )
}
