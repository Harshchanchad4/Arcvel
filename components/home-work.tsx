'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { workImages } from '@/lib/images'
import type { Project } from '@/lib/work'

// Turns "A · B · C" from the work data into "A, B and C".
const list = (s: string) => {
  const parts = s.split(' · ')
  return parts.length < 2 ? s : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`
}

// All projects as a horizontal track: scroll, swipe, or use the buttons. The
// counter follows whichever card is nearest the left edge.
export function HomeWork({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const cards = Array.from(el.children) as HTMLElement[]
      const left = el.scrollLeft + parseFloat(getComputedStyle(el).paddingLeft)
      let nearest = 0
      cards.forEach((c, i) => { if (Math.abs(c.offsetLeft - left) < Math.abs(cards[nearest].offsetLeft - left)) nearest = i })
      // At the end of the track the last cards can't reach the left edge.
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) nearest = cards.length - 1
      setIndex(nearest)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const go = (to: number) => {
    const el = track.current
    const card = el?.children[Math.max(0, Math.min(projects.length - 1, to))] as HTMLElement | undefined
    if (el && card) el.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: 'smooth' })
  }

  return (
    <div className="hwk">
      <div className="hwk-controls">
        <p aria-live="polite"><span>{index + 1}</span> of {projects.length}</p>
        <div className="hwk-progress" aria-hidden="true"><span style={{ width: `${((index + 1) / projects.length) * 100}%` }} /></div>
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous project"><ChevronLeft className="size-5" /></button>
        <button type="button" onClick={() => go(index + 1)} disabled={index === projects.length - 1} aria-label="Next project"><ChevronRight className="size-5" /></button>
      </div>
      <ul className="hwk-track" ref={track} tabIndex={0} aria-label="Projects">
        {projects.map(p => (
          <li key={p.title}>
            <Link href="/work" className="hwk-card">
              {workImages[p.title] && <div className="hwk-media"><Image src={workImages[p.title].src} alt={workImages[p.title].alt} fill sizes="(max-width: 640px) 84vw, 480px" /></div>}
              <div className="hwk-body">
              <p className="hwk-tag"><span>{p.category}</span><em>{list(p.sector)}</em></p>
              <h3>{p.title}</h3>
              <p className="hwk-problem">{p.problem}</p>
              <div className="hwk-result">
                <p className="hwk-result-label">Result</p>
                <p>{p.result}</p>
              </div>
              <ul className="hwk-chips" aria-label="Built with">{p.technology.split(' · ').map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
