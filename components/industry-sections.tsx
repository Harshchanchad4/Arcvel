'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import type { SiteImage } from '@/lib/images'
import type { IndustryChallenge, IndustryExtras, IndustrySolution } from '@/lib/industries'

const num = (i: number) => String(i + 1).padStart(2, '0')

const EASE = [0.16, 1, 0.3, 1] as const
const VIEWPORT = { once: true, amount: 0.12 } as const

export interface IndustryCardItem {
  title: string
  copy: string
  href?: string
  cta?: string
  image?: SiteImage
}

// Animated grid of industry / related-solution cards with staggered scroll reveal and hover lift.
export function IndustryCardGrid({ items }: { items: IndustryCardItem[] }) {
  const cols = items.length % 3 === 0 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
  return (
    <div className={`grid gap-5 ${cols}`}>
      {items.map((item, i) => {
        const body = (
          <>
            {item.image && (
              <span className="card-media">
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 768px) 100vw, 420px" />
              </span>
            )}
            <h3>{item.title}</h3>
            <p className="card-copy">{item.copy}</p>
            {item.href && <span className="card-link">{item.cta || 'Learn more'}</span>}
          </>
        )
        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.55, delay: Math.min(i * 0.06, 0.24), ease: EASE }}
            whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE } }}
            className="h-full"
          >
            {item.href ? (
              <Link href={item.href} className="capability-card is-link is-visible h-full">
                {body}
              </Link>
            ) : (
              <article className="capability-card is-visible h-full">{body}</article>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}

// The problems teams in this industry face, numbered so solutions can point back to them.
export function IndustryChallenges({ items }: { items: IndustryChallenge[] }) {
  return (
    <ol className="ind-challenges">
      {items.map((c, i) => (
        <motion.li
          key={c.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.24), ease: EASE }}
          whileHover={{ backgroundColor: 'rgba(47, 95, 208, 0.035)', transition: { duration: 0.2, ease: EASE } }}
        >
          <span className="ind-num">{num(i)}</span>
          <h3>{c.title}</h3>
          <p>{c.copy}</p>
        </motion.li>
      ))}
    </ol>
  )
}

// Each solution: what it is, which problems it fixes, how the technology helps, and the stack.
export function IndustrySolutions({ items }: { items: IndustrySolution[] }) {
  return (
    <ol className="ind-solutions">
      {items.map((s, i) => (
        <motion.li
          key={s.title}
          className="ind-solution"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.55, delay: Math.min(i * 0.07, 0.21), ease: EASE }}
          whileHover={{ y: -2, transition: { duration: 0.25, ease: EASE } }}
        >
          <div className="ind-solution-head">
            <h3>{s.title}</h3>
            <p className="ind-fixes"><span>Fixes</span>{s.fixes.map(f => <b key={f}>{num(f)}</b>)}</p>
            <p className="ind-solution-copy">{s.copy}</p>
          </div>
          <div className="ind-solution-how">
            <p className="ind-label">How the technology helps</p>
            <p>{s.how}</p>
            <ul aria-label="Technology">{s.tech.map(t => <li key={t}>{t}</li>)}</ul>
          </div>
        </motion.li>
      ))}
    </ol>
  )
}

// Rules we design for, region by region.
export function IndustryCompliance({ regions }: { regions: IndustryExtras['compliance'] }) {
  return (
    <ul className="work-regions">
      {regions.map((r, i) => (
        <motion.li
          key={r.region}
          className="work-region"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, delay: Math.min(i * 0.07, 0.21), ease: EASE }}
          whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE } }}
        >
          <h3>{r.region}</h3>
          <ul>{r.rules.map(rule => <li key={rule}><Check aria-hidden="true" />{rule}</li>)}</ul>
        </motion.li>
      ))}
    </ul>
  )
}

// How this industry connects to D2C and e-commerce, our main focus.
export function IndustryCommerce({ title, copy, points }: IndustryExtras['commerce']) {
  return (
    <motion.div
      className="ind-commerce"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div>
        <p className="ind-label">D2C & e-commerce</p>
        <h2>{title}</h2>
        <p>{copy}</p>
        <Link href="/d2c" className="ind-commerce-link">See D2C &amp; e-commerce <ArrowRight aria-hidden="true" /></Link>
      </div>
      <ul>{points.map(p => <li key={p}><Check aria-hidden="true" />{p}</li>)}</ul>
    </motion.div>
  )
}
