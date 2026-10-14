'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'

// The five checks as a pipeline: a line runs down through them and fills as
// the reader scrolls, ticking off each check it passes, ending at the shortlist.
export function VettingPipeline({ checks }: { checks: [string, string][] }) {
  const list = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setProgress(1); return }
    let raf = 0
    const update = () => {
      raf = 0
      const el = list.current
      if (!el) return
      const r = el.getBoundingClientRect()
      setProgress(Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height)))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const steps = checks.length + 1
  const passed = (i: number) => progress >= (i + 0.5) / steps

  return (
    <div className="vp">
      <div className="vp-side">
        <h2>How we vet every candidate</h2>
        <p>No one reaches your shortlist until an engineer has vouched for them. Every candidate passes all five checks, so your time goes on conversations, not screening.</p>
        <p className="vp-count" aria-hidden="true">{checks.filter((_, i) => passed(i)).length} of {checks.length} checks passed</p>
      </div>
      <ol className="vp-list" ref={list} style={{ '--p': progress } as React.CSSProperties}>
        {checks.map(([title, copy], i) => (
          <li key={title} className={passed(i) ? 'is-passed' : ''}>
            <span className="vp-node" aria-hidden="true"><Check className="size-4" /></span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
        <li className={`vp-outcome ${passed(checks.length) ? 'is-passed' : ''}`}>
          <span className="vp-node" aria-hidden="true"><Check className="size-4" /></span>
          <h3>Your verified shortlist</h3>
          <p>Only candidates who pass all five checks reach you, each with a written report your team can read in minutes.</p>
          <Link href="/recruitment#shortlist" className="card-link">What the report includes</Link>
        </li>
      </ol>
    </div>
  )
}
