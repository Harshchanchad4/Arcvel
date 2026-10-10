'use client'

import Link from 'next/link'
import { Fragment, useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowUpRight, ChevronRight, Check } from 'lucide-react'
import { Watermark } from '@/components/watermark'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react'

// Shared entrance variants — a soft fade + slide-up with an eased curve.
// Children stagger so each element arrives just after the previous one.
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

// Above-the-fold entrance. Heroes animate with a CSS keyframe (.enter) instead of
// Motion so they are visible in the server-rendered HTML and never wait on
// hydration to appear; --i staggers each element.
const enter = (i: number) => ({ '--i': i } as CSSProperties)

// A capability showcase: a list of capabilities on one side and the selected
// one in a larger panel that crossfades (AnimatePresence) on change. Below the
// two-column breakpoint the list becomes a tap-to-expand accordion.
type CardItem = { title: string; copy: string; href?: string; label?: string; cta?: string; points?: string[] }

const capCta = (it: CardItem) => it.cta ?? (it.href ? 'Explore capability' : 'Discuss this capability')

export function CapabilityShowcase({ items }: { items: CardItem[] }) {
  const [active, setActive] = useState(0)
  const item = items[active]
  const href = item.href ?? '/contact'
  const cta = capCta(item)

  return (
    <motion.div
      className="cap-showcase"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <ul className="cap-showcase-list">
        {items.map((it, i) => {
          const isActive = i === active
          return (
            <li key={it.title}>
              <button type="button" className={`cap-showcase-tab${isActive ? ' is-active' : ''}`} onClick={() => setActive(i)}>
                {isActive && <motion.span layoutId="cap-active-bar" className="cap-tab-bar" transition={{ type: 'spring', stiffness: 420, damping: 38 }} />}
                <span className="cap-tab-title">{it.title}</span>
                <ChevronRight className="cap-tab-arrow size-4" />
              </button>
              <div className="cap-tab-panel" data-open={isActive}>
                <div className="cap-tab-panel-inner">
                  <p className="cap-feature-copy">{it.copy}</p>
                  {it.points && (
                    <ul className="cap-feature-points">
                      {it.points.map(point => <li key={point}><Check className="size-4" /><span>{point}</span></li>)}
                    </ul>
                  )}
                  <Link href={it.href ?? '/contact'} className="card-link">{capCta(it)} <ArrowUpRight className="size-4" /></Link>
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="cap-showcase-feature">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="cap-feature-inner"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3>{item.title}</h3>
            <p className="cap-feature-copy">{item.copy}</p>
            {item.points && (
              <ul className="cap-feature-points">
                {item.points.map(point => (
                  <li key={point}><Check className="size-4" /><span>{point}</span></li>
                ))}
              </ul>
            )}
            <Link href={href} className="card-link">
              {cta} <ArrowUpRight className="size-4" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// Technology stack grid. Groups stagger in on scroll and each tag staggers in
// after its group heading; tags lift and glow on hover for a tactile feel.
const stackContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const stackGroup: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.03, delayChildren: 0.08 } },
}

const stackTag: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
}

export function TechStack({ groups }: { groups: [string, string[]][] }) {
  return (
    <motion.div
      className="tech-grid mt-12"
      variants={stackContainer}
      initial={'hidden'}
      whileInView={'show'}
      viewport={{ once: true, amount: 0.15 }}
    >
      {groups.map(([group, items]) => (
        <motion.div className="tech-group" key={group} variants={stackGroup}>
          <motion.p variants={stackTag}>{group}</motion.p>
          <div>
            {items.map(it => (
              <motion.span key={it} variants={stackTag}>{it}</motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}

// Services page hero.
export function ServicesHero() {
  return (
    <section className="svc-hero svc-hero-single shell">
      <div className="svc-hero-copy">
        <p className="eyebrow enter" style={enter(0)}>SERVICES</p>
        <h1 className="enter" style={enter(1)}>Software and AI engineering, from first build to long-term support.</h1>
        <p className="page-lede enter" style={enter(2)}>We build web platforms, AI agents, mobile apps, and the cloud they run on. One senior team owns the work from the first plan to production.</p>
        <div className="svc-hero-cta enter" style={enter(3)}>
          <Link href="/contact" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Start a project <ArrowUpRight className="ml-2 size-4 shrink-0" /></Link>
          <Link href="#capabilities" className="button-secondary inline-flex min-h-12 items-center rounded-sm px-5 py-3">See what we build</Link>
        </div>
      </div>
    </section>
  )
}

// Engagement models: simple cards that stagger in on scroll.
export function EngagementModels({ items }: { items: [string, string][] }) {
  return (
    <motion.div
      className="engage-grid mt-12"
      variants={container}
      initial={'hidden'}
      whileInView={'show'}
      viewport={{ once: true, amount: 0.2 }}
    >
      {items.map(([title, copy]) => {
        return (
          <motion.article className="engage-card" key={title} variants={item}>
            <h3>{title}</h3>
            <p>{copy}</p>
          </motion.article>
        )
      })}
    </motion.div>
  )
}

// Reusable split hero — animated copy + CTAs on the left, an arbitrary panel on
// the right. Powers the solutions index and every solution detail page so none
// of them leave the right half of the hero empty.
type HeroCta = { label: string; href: string }

export function SplitHero({ eyebrow, title, copy, primary, secondary, trust, watermark = false, children }: {
  eyebrow: string
  title: string
  copy: string
  primary?: HeroCta
  secondary?: HeroCta
  trust?: string[]
  /** Show the faint "arcvel" wordmark behind the hero — reserved for a few pages. */
  watermark?: boolean
  children?: ReactNode
}) {
  return (
    <section className={`svc-hero shell${children ? '' : ' svc-hero-single'}`}>
      {watermark && <Watermark />}
      <div className="svc-hero-copy">
        <p className="eyebrow enter" style={enter(0)}><span className="pulse-dot" /> {eyebrow}</p>
        <h1 className="enter" style={enter(1)}>{title}</h1>
        <p className="page-lede enter" style={enter(2)}>{copy}</p>
        {(primary || secondary) && (
          <div className="svc-hero-cta enter" style={enter(3)}>
            {primary && <Link href={primary.href} className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">{primary.label} <ArrowUpRight className="ml-2 size-4 shrink-0" /></Link>}
            {secondary && <Link href={secondary.href} className="button-secondary inline-flex min-h-12 items-center rounded-sm px-5 py-3">{secondary.label}</Link>}
          </div>
        )}
        {trust && trust.length > 0 && (
          <p className="hero-trust enter" style={enter(4)}>
            <Check />
            {trust.map((t, i) => (
              <Fragment key={t}>{i > 0 && <span>•</span>} {t} </Fragment>
            ))}
          </p>
        )}
      </div>

      {children && (
        <div className="svc-hero-panel enter" style={enter(2)}>
          <span className="svc-panel-grid" aria-hidden="true" />
          {children}
        </div>
      )}
    </section>
  )
}

// A single metric that counts up from zero to its target with an eased curve
// once its parent band scrolls into view. Reduced-motion jumps straight to the
// final value.
function CountUp({ value, suffix, active }: { value: number; suffix?: string; active: boolean }) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (reduce) { setN(value); return }
    if (!active) return
    let raf = 0
    const start = performance.now()
    const dur = 1300
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, value, reduce])
  return <>{n}{suffix}</>
}

// Animated metric band — a row of large numbers that count up when scrolled
// into view. A modern credibility beat that reuses the site's card language.
type Metric = { value: number; suffix?: string; label: string }

export function StatStrip({ items }: { items: Metric[] }) {
  const [active, setActive] = useState(false)
  return (
    <motion.div
      className="stat-strip"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onViewportEnter={() => setActive(true)}
    >
      {items.map(m => (
        <div className="stat-strip-item" key={m.label}>
          <strong><CountUp value={m.value} suffix={m.suffix} active={active} /></strong>
          <span>{m.label}</span>
        </div>
      ))}
    </motion.div>
  )
}
