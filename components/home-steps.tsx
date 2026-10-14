'use client'
import { useEffect, useRef, useState } from 'react'

type Step = { title: string; copy: string }

// When the steps come into view they switch on one after another and the line
// above them fills, acting out the process. Hovering a step brings it forward.
export function HomeSteps({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLOListElement>(null)
  const [reached, setReached] = useState(-1)
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setReached(steps.length - 1); return }
    const timers: number[] = []
    const observer = new IntersectionObserver(([entry], obs) => {
      if (!entry.isIntersecting) return
      obs.disconnect()
      steps.forEach((_, i) => timers.push(window.setTimeout(() => setReached(i), 250 + i * 650)))
    }, { threshold: 0.4 })
    observer.observe(el)
    return () => { observer.disconnect(); timers.forEach(clearTimeout) }
  }, [steps])

  const fill = reached < 0 ? 0 : (reached + 1) / steps.length

  return (
    <ol className="hst" ref={root} style={{ '--fill': fill, '--n': steps.length } as React.CSSProperties} onMouseLeave={() => setHover(null)}>
      {steps.map((st, i) => (
        <li key={st.title} className={`${i <= reached ? 'is-on' : ''} ${hover === i ? 'is-hover' : ''}`} onMouseEnter={() => setHover(i)}>
          <span className="hst-num" aria-hidden="true">{i + 1}</span>
          <h3>{st.title}</h3>
          <p>{st.copy}</p>
        </li>
      ))}
    </ol>
  )
}
