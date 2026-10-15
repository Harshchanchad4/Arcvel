'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { differentiatorImages } from '@/lib/images'

export type Differentiator = { title: string; copy: string }

// A horizontal, swipeable row of cards. Cards alternate photo-first and
// text-first so the row reads as a staggered strip. Arrow buttons scroll by one
// card; the bar underneath shows how far along the row you are.
export function HomeDifferentiators({ items }: { items: Differentiator[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [progress, setProgress] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 1)
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const step = (dir: 1 | -1) => {
    const el = track.current
    const card = el?.querySelector('li')
    if (!el || !card) return
    // Step from the card nearest the current position (not from wherever a
    // still-running smooth scroll is), so quick repeated clicks land on cards.
    const stride = card.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0)
    const target = (Math.round(el.scrollLeft / stride) + dir) * stride
    el.scrollTo({ left: Math.max(0, Math.min(target, el.scrollWidth - el.clientWidth)), behavior: 'smooth' })
  }

  return (
    <div className="hd">
      <div className="hd-head">
        <div>
          <h2>Our differentiators</h2>
          <p>What you get when you work with us, and what you don&apos;t have to manage yourself.</p>
        </div>
        <div className="hd-nav">
          <button type="button" onClick={() => step(-1)} disabled={edges.start} aria-label="Previous"><ArrowLeft aria-hidden="true" /></button>
          <button type="button" onClick={() => step(1)} disabled={edges.end} aria-label="Next"><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>

      <ul ref={track} className="hd-track" onScroll={update} tabIndex={0} aria-label="Our differentiators, scroll for more">
        {items.map((d, i) => {
          const image = differentiatorImages[d.title]
          return (
            <li key={d.title} className={`hd-card ${i % 2 ? 'is-text-first' : ''}`}>
              <div className="hd-media">{image && <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 82vw, (max-width: 1100px) 46vw, 400px" />}</div>
              <div className="hd-body">
                <span className="hd-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{d.title}</h3>
                <p>{d.copy}</p>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="hd-foot">
        <span className="hd-bar" aria-hidden="true"><i style={{ transform: `scaleX(${Math.max(progress, 0.08)})` }} /></span>
        <Link href="/about" className="hw-more">How we work</Link>
      </div>
    </div>
  )
}
