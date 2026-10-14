'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

type Reason = { title: string; copy: string }

// The heading stays put while the reasons scroll past; the one crossing the
// middle of the screen is in focus and the others step back.
export function HomeWhy({ reasons }: { reasons: Reason[] }) {
  const items = useRef<(HTMLLIElement | null)[]>([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)) })
    }, { rootMargin: '-45% 0px -45% 0px' })
    items.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="hwy">
      <div className="hwy-side">
        <h2>Senior engineers, close to the work.</h2>
        <p>What you get when you hire us, in three parts.</p>
        <ol className="hwy-dots" aria-hidden="true">
          {reasons.map((r, i) => <li key={r.title} className={i === active ? 'is-active' : ''} />)}
        </ol>
        <Link href="/about" className="hw-more">How we work</Link>
      </div>
      <ul className="hwy-list">
        {reasons.map((r, i) => (
          <li key={r.title} data-i={i} ref={el => { items.current[i] = el }} className={i === active ? 'is-active' : ''}>
            <h3>{r.title}</h3>
            <p>{r.copy}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
