import { BrainCircuit, Layers, ShoppingBag, UserCheck, type LucideIcon } from 'lucide-react'

export type Differentiator = { title: string; copy: string; icon: 'senior' | 'd2c' | 'team' | 'ai' }

const icons: Record<Differentiator['icon'], LucideIcon> = { senior: UserCheck, d2c: ShoppingBag, team: Layers, ai: BrainCircuit }

// What holds at every stage of the flow: a strip along the bottom of the flow panel.
export function HomeDifferentiators({ items }: { items: Differentiator[] }) {
  return (
    <ul className="hd" aria-label="At every stage">
      {items.map(d => {
        const Icon = icons[d.icon]
        return (
          <li key={d.title}>
            <span className="hd-icon"><Icon aria-hidden="true" /></span>
            <span><strong>{d.title}</strong><span>{d.copy}</span></span>
          </li>
        )
      })}
    </ul>
  )
}
