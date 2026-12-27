'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import type { Position } from '@/lib/site-data'

const mobile = () => window.matchMedia('(max-width: 900px)').matches

// Open positions (how to apply is in the note under the board). Desktop: the
// list on the left, and hovering or focusing a role shows its details in the
// panel on the right. Mobile: each role is an accordion.
export function PositionBoard({ items }: { items: Position[] }) {
  const [active, setActive] = useState<number | null>(0)
  const show = (i: number) => { if (!mobile()) setActive(i) }
  const toggle = (i: number) => setActive(a => (mobile() && a === i ? null : i))

  return (
    <motion.div
      className="pos-board"
      style={{ '--pos-rows': items.length } as React.CSSProperties}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {items.map((p, i) => {
        const open = active === i
        const id = `pos-${i}`
        return (
          <div key={p.title} className="pos-item" data-open={open || undefined}>
            <button type="button" className="pos-row" aria-expanded={open} aria-controls={id} onMouseEnter={() => show(i)} onFocus={() => show(i)} onClick={() => toggle(i)}>
              <span className="pos-row-team">{p.team}</span>
              <span className="pos-row-title">{p.title}</span>
              <span className="pos-row-exp">{p.experience}</span>
              <ChevronDown className="pos-row-icon" aria-hidden="true" />
            </button>
            <div id={id} className="pos-detail" role="region" aria-label={p.title}>
              <p className="pos-detail-meta">{p.team} · {p.experience}</p>
              <h3>{p.title}</h3>
              <p className="pos-detail-summary">{p.summary}</p>
              <div className="pos-detail-block">
                <h4>Roles &amp; responsibilities</h4>
                <ul className="pos-list">{p.responsibilities.map(r => <li key={r}>{r}</li>)}</ul>
              </div>
              <div className="pos-detail-cols">
                <div className="pos-detail-block">
                  <h4>Technical skills</h4>
                  <ul className="pos-chips">{p.technical.map(t => <li key={t}>{t}</li>)}</ul>
                </div>
                <div className="pos-detail-block">
                  <h4>Soft skills</h4>
                  <ul className="pos-chips pos-chips-soft">{p.soft.map(t => <li key={t}>{t}</li>)}</ul>
                </div>
              </div>
              <div className="pos-detail-block">
                <h4>Experience</h4>
                <p>{p.experienceNote}</p>
              </div>
            </div>
          </div>
        )
      })}
    </motion.div>
  )
}
