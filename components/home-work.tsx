'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const engagements = [
  {
    title: 'Commerce at scale',
    category: 'D2C storefronts',
    stack: 'Shopify · Headless · Performance',
    bring: 'Senior storefront engineers who understand the commercial detail behind the build.',
    scope: 'Themes, headless commerce, merchandising, checkout, and the integrations that keep the store moving.',
  },
  {
    title: 'Connected customer journeys',
    category: 'CRM & retention',
    stack: 'Customer data · APIs · Workflows',
    bring: 'Engineers who connect customer, service, and commerce data into a system teams can act on.',
    scope: 'CRM integrations, lifecycle workflows, service context, and the operational edges around the storefront.',
  },
  {
    title: 'Complex products made clearer',
    category: 'Manufacturing & platforms',
    stack: 'Product data · Portals · Enquiries',
    bring: 'Product-minded developers who make technical information easier for buyers and internal teams to use.',
    scope: 'Specification libraries, product discovery, dealer portals, quote flows, and internal system connections.',
  },
  {
    title: 'Engineers inside the team',
    category: 'Embedded delivery',
    stack: 'React · Node.js · Python',
    bring: 'Senior developers who join your rituals, tools, and time zones without adding another layer of process.',
    scope: 'A focused specialist or a small pod, working alongside your product, design, and engineering leads.',
  },
] as const

export function HomeWork() {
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
    const card = el?.children[Math.max(0, Math.min(engagements.length - 1, to))] as HTMLElement | undefined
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
            <h2>Experience that travels.</h2>
            <p>Our engineers have worked inside demanding commerce, CRM, and platform teams. Client names stay private; the responsibility and kind of work do not.</p>
          </div>
          <div className="hwk-controls">
            <p aria-live="polite"><span>{index + 1}</span> of {engagements.length}</p>
            <div className="hwk-progress" aria-hidden="true"><span style={{ width: `${((index + 1) / engagements.length) * 100}%` }} /></div>
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous project"><ChevronLeft className="size-5" /></button>
            <button type="button" onClick={() => go(index + 1)} disabled={index === engagements.length - 1} aria-label="Next experience"><ChevronRight className="size-5" /></button>
          </div>
        </div>
        <ul className="hwk-track" ref={track} tabIndex={0} aria-label="Arcvel experience">
        {engagements.map(item => (
          <li key={item.title}>
            <article className="hwk-card">
              <div className="hwk-stack" aria-label="Experience area">{item.stack}</div>
              <div className="hwk-ident">
                <p className="hwk-cat"><b>{item.category}</b></p>
                <h3>{item.title}</h3>
              </div>
              <div className="hwk-row">
                <p className="hwk-label">What we bring</p>
                <p>{item.bring}</p>
              </div>
              <div className="hwk-row hwk-win">
                <p className="hwk-label">Typical scope</p>
                <p>{item.scope}</p>
              </div>
              <Link href="/contact" className="hwk-card-link">Talk through your team’s gap <span aria-hidden="true">↗</span></Link>
            </article>
          </li>
        ))}
        </ul>
      </div>
    </div>
  )
}
