export type Differentiator = { title: string; copy: string; icon: 'senior' | 'd2c' | 'team' | 'ai' }

// What holds at every stage of the flow: a strip along the bottom of the flow panel.
export function HomeDifferentiators({ items }: { items: Differentiator[] }) {
  return (
    <ul className="hd" aria-label="At every stage">
      {items.map(d => <li key={d.title}><strong>{d.title}</strong><span>{d.copy}</span></li>)}
    </ul>
  )
}
