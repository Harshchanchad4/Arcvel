'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { techIcons } from '@/lib/tech-icons'
import type { Project } from '@/lib/work'

// Turns "A · B · C" from the work data into "A, B and C".
const list = (s: string) => {
  const parts = s.split(' · ')
  return parts.length < 2 ? s : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`
}

export function HomeWork({ projects }: { projects: Project[] }) {
  const section = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    const wrap = section.current
    const viewport = stage.current
    const el = track.current
    if (!wrap || !viewport || !el) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const wide = window.matchMedia('(min-width: 901px)')
    let distance = 0
    let frame = 0
    let isPinned = false

    const update = () => {
      frame = 0
      if (!isPinned) return
      const top = wrap.getBoundingClientRect().top
      const position = Math.max(0, Math.min(distance, -top))
      el.style.transform = `translate3d(${-position}px, 0, 0)`
      const cards = Array.from(el.children) as HTMLElement[]
      const focalPoint = position + viewport.clientWidth * .42
      let nearest = 0
      cards.forEach((card, i) => {
        if (Math.abs(card.offsetLeft + card.offsetWidth / 2 - focalPoint) < Math.abs(cards[nearest].offsetLeft + cards[nearest].offsetWidth / 2 - focalPoint)) nearest = i
      })
      setIndex(previous => previous === nearest ? previous : nearest)
    }

    const onScroll = () => {
      if (!isPinned) {
        const cards = Array.from(el.children) as HTMLElement[]
        const left = el.scrollLeft + el.clientWidth * .42
        let nearest = 0
        cards.forEach((card, i) => {
          if (Math.abs(card.offsetLeft + card.offsetWidth / 2 - left) < Math.abs(cards[nearest].offsetLeft + cards[nearest].offsetWidth / 2 - left)) nearest = i
        })
        setIndex(previous => previous === nearest ? previous : nearest)
      } else if (!frame) frame = requestAnimationFrame(update)
    }

    const measure = () => {
      isPinned = wide.matches && !motion.matches
      setPinned(isPinned)
      el.style.transform = ''
      if (isPinned) {
        const last = el.lastElementChild as HTMLElement | null
        distance = last ? Math.max(0, last.offsetLeft + last.offsetWidth + 32 - viewport.clientWidth) : 0
        wrap.style.height = `${viewport.clientHeight + distance}px`
        update()
      } else {
        wrap.style.height = ''
        onScroll()
      }
    }

    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(viewport)
    observer?.observe(el)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('scroll', onScroll, { passive: true })
    wide.addEventListener('change', measure)
    motion.addEventListener('change', measure)
    measure()
    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
      el.removeEventListener('scroll', onScroll)
      wide.removeEventListener('change', measure)
      motion.removeEventListener('change', measure)
      wrap.style.height = ''
      el.style.transform = ''
    }
  }, [])

  const go = (to: number) => {
    const el = track.current
    const card = el?.children[Math.max(0, Math.min(projects.length - 1, to))] as HTMLElement | undefined
    if (!el || !card) return
    if (pinned && section.current && stage.current) {
      const max = section.current.offsetHeight - stage.current.offsetHeight
      const target = Math.min(max, Math.max(0, card.offsetLeft + card.offsetWidth / 2 - stage.current.clientWidth * .42))
      window.scrollTo({ top: section.current.getBoundingClientRect().top + window.scrollY + target, behavior: 'smooth' })
    } else el.scrollTo({ left: card.offsetLeft - 24, behavior: 'smooth' })
  }

  return (
    <div className="hwk-scroll" ref={section}>
      <div className="hwk-stage" ref={stage}>
        <div className="shell hwk-heading">
          <div className="hw-head">
            <h2>Recent work</h2>
            <p>Client names stay private. We are happy to walk you through any of these on a call.</p>
          </div>
          <div className="hwk-controls">
            <p aria-live="polite"><span>{index + 1}</span> of {projects.length}</p>
            <div className="hwk-progress" aria-hidden="true"><span style={{ width: `${((index + 1) / projects.length) * 100}%` }} /></div>
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous project"><ChevronLeft className="size-5" /></button>
            <button type="button" onClick={() => go(index + 1)} disabled={index === projects.length - 1} aria-label="Next project"><ChevronRight className="size-5" /></button>
          </div>
        </div>
        <ul className="hwk-track" ref={track} tabIndex={0} aria-label="Projects">
        {projects.map(p => (
          <li key={p.title}>
            <Link href={`/work/${p.slug}`} className="hwk-card">
              <ul className="hwk-stack" aria-label="Built with">
                {p.technology.split(' · ').map(t => (
                  <li key={t}>
                    {techIcons[t] && <svg viewBox="0 0 24 24" aria-hidden="true"><path d={techIcons[t]} /></svg>}
                    {t}
                  </li>
                ))}
              </ul>
              <div className="hwk-ident">
                <p className="hwk-cat"><b>{p.category}</b>{list(p.sector)}</p>
                <h3>{p.title}</h3>
              </div>
              <div className="hwk-row">
                <p className="hwk-label">Problem</p>
                <p>{p.problem}</p>
              </div>
              <div className="hwk-row hwk-win">
                <p className="hwk-label">Result</p>
                <p>{p.result}</p>
              </div>
            </Link>
          </li>
        ))}
        </ul>
      </div>
    </div>
  )
}
