'use client'
import { useEffect, useState } from 'react'

// The five stages of a case study. On desktop a sticky side rail, on mobile a
// sticky bar under the header; either way it marks the stage being read.
export function CaseStudyRail({ stages }: { stages: { id: string; name: string }[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const els = stages.map(s => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el)
    // A stage counts as current once its top passes a line ~35% down the viewport.
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(els.indexOf(e.target as HTMLElement))
    }, { rootMargin: '-35% 0px -60% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [stages])

  return (
    <nav className="cs-rail" aria-label="Case study stages">
      <ol>
        {stages.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={i === active ? 'step' : undefined} data-done={i < active ? '' : undefined}>
              <span>{String(i + 1).padStart(2, '0')}</span>{s.name}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
