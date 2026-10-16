import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import type { IndustryChallenge, IndustryExtras, IndustrySolution } from '@/lib/industries'

const num = (i: number) => String(i + 1).padStart(2, '0')

// The problems teams in this industry face, numbered so solutions can point back to them.
export function IndustryChallenges({ items }: { items: IndustryChallenge[] }) {
  return (
    <ol className="ind-challenges">
      {items.map((c, i) => (
        <li key={c.title} className="reveal">
          <span className="ind-num">{num(i)}</span>
          <h3>{c.title}</h3>
          <p>{c.copy}</p>
        </li>
      ))}
    </ol>
  )
}

// Each solution: what it is, which problems it fixes, how the technology helps, and the stack.
export function IndustrySolutions({ items }: { items: IndustrySolution[] }) {
  return (
    <ol className="ind-solutions">
      {items.map(s => (
        <li key={s.title} className="ind-solution reveal">
          <div className="ind-solution-head">
            <h3>{s.title}</h3>
            <p className="ind-fixes"><span>Fixes</span>{s.fixes.map(f => <b key={f}>{num(f)}</b>)}</p>
            <p className="ind-solution-copy">{s.copy}</p>
          </div>
          <div className="ind-solution-how">
            <p className="ind-label">How the technology helps</p>
            <p>{s.how}</p>
            <ul aria-label="Technology">{s.tech.map(t => <li key={t}>{t}</li>)}</ul>
          </div>
        </li>
      ))}
    </ol>
  )
}

// Rules we design for, region by region.
export function IndustryCompliance({ regions }: { regions: IndustryExtras['compliance'] }) {
  return (
    <ul className="work-regions">
      {regions.map(r => (
        <li key={r.region} className="work-region reveal">
          <h3>{r.region}</h3>
          <ul>{r.rules.map(rule => <li key={rule}><Check aria-hidden="true" />{rule}</li>)}</ul>
        </li>
      ))}
    </ul>
  )
}

// How this industry connects to D2C and e-commerce, our main focus.
export function IndustryCommerce({ title, copy, points }: IndustryExtras['commerce']) {
  return (
    <div className="ind-commerce">
      <div>
        <p className="ind-label">D2C & e-commerce</p>
        <h2>{title}</h2>
        <p>{copy}</p>
        <Link href="/d2c" className="ind-commerce-link">See D2C &amp; e-commerce <ArrowRight aria-hidden="true" /></Link>
      </div>
      <ul>{points.map(p => <li key={p}><Check aria-hidden="true" />{p}</li>)}</ul>
    </div>
  )
}
