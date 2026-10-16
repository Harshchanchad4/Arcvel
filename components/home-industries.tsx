'use client'
import { useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { industryLinks } from '@/lib/site-data'
import { industryImages } from '@/lib/images'

const num = (i: number) => String(i + 1).padStart(2, '0')

// Desktop: a numbered list drives a row of photo panels; the active panel widens
// to show the details. Phones: the panels become a swipeable strip of tall cards.
export function HomeIndustries({ head }: { head: ReactNode }) {
  const [active, setActive] = useState(0)

  return (
    <div className="hi">
      <div className="hi-side">
      {head}
      <ol className="hi-list">
        {industryLinks.map((ind, i) => (
          <li key={ind.href}>
            <Link href={ind.href} className="hi-row" data-active={i === active ? '' : undefined} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <span className="hi-num">/{num(i)}</span>
              <span className="hi-name">{ind.title}</span>
              <ArrowRight className="hi-go" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
      </div>

      {/* Mirrors the list for pointer users; the list above is the keyboard and screen-reader path. */}
      <div className="hi-panels" aria-hidden="true">
        {industryLinks.map((ind, i) => (
          <Panel key={ind.href} index={i} active={i === active} onEnter={() => setActive(i)} tabbable={false} />
        ))}
      </div>

      <ul className="hi-strip">
        {industryLinks.map((ind, i) => <li key={ind.href}><Panel index={i} active tabbable /></li>)}
      </ul>
    </div>
  )
}

function Panel({ index, active, onEnter, tabbable }: { index: number; active: boolean; onEnter?: () => void; tabbable: boolean }) {
  const ind = industryLinks[index]
  const image = industryImages[ind.href]
  return (
    <Link href={ind.href} className="hi-panel" data-active={active ? '' : undefined} onMouseEnter={onEnter} tabIndex={tabbable ? undefined : -1}>
      {image && <Image src={image.src} alt={tabbable ? image.alt : ''} fill sizes="(max-width: 900px) 80vw, 640px" />}
      <span className="hi-panel-num">/{num(index)}</span>
      <span className="hi-panel-body">
        <strong>{ind.title}</strong>
        <span className="hi-panel-copy">{ind.copy}</span>
        <span className="hi-panel-cta">Explore {ind.title.split(' & ')[0]}<ArrowRight aria-hidden="true" /></span>
      </span>
    </Link>
  )
}
