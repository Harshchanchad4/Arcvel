'use client'
import { useState } from 'react'
import Link from 'next/link'

export type HomeService = { title: string; copy: string; work: string[]; href: string }

// Big service names as an index. Hovering or focusing a name shows its detail
// in the side panel; on small screens each detail sits under its name instead.
export function HomeServices({ services }: { services: HomeService[] }) {
  const [active, setActive] = useState(0)
  const current = services[active]

  return (
    <div className="hs">
      <ul className="hs-list">
        {services.map((s, i) => (
          <li key={s.title}>
            <Link
              href={s.href}
              className={`hs-name ${i === active ? 'is-active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              {s.title}
            </Link>
            <p className="hs-inline">{s.copy}</p>
          </li>
        ))}
      </ul>
      <div className="hs-panel" aria-live="polite">
        <p key={current.title} className="hs-panel-copy">{current.copy}</p>
        <p className="hs-panel-head">Typical work</p>
        <ul className="hs-panel-work">
          {current.work.map(w => <li key={w}>{w}</li>)}
        </ul>
        <Link href={current.href} className="hs-panel-link">More on {current.title}</Link>
      </div>
    </div>
  )
}
