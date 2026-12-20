'use client'

import Image from 'next/image'
import Link from 'next/link'
import { createRef, Fragment, useEffect, useLayoutEffect, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { ChevronRight, Check } from 'lucide-react'
import { Watermark } from '@/components/watermark'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type Variants } from 'motion/react'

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
                  <Link href={it.href ?? '/contact'} className="card-link">{capCta(it)}</Link>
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
              {cta}
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// Grouped items (tools, roles, terms): every category visible at once as one
// row, so nothing hides behind a click. Chips cascade in once as each row
// scrolls into view.
const stackEase = [0.16, 1, 0.3, 1] as const

export function TechStack({ groups }: { groups: [string, string[]][] }) {
  const reduce = useReducedMotion()
  const chip: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: reduce ? 0.2 : 0.5, ease: stackEase } },
  }
  return (
    <div className="stack">
      {groups.map(([group, items]) => (
        <section key={group} className="stack-row" aria-label={group}>
          <h3>
            <span className="stack-row-name">{group}</span>
          </h3>
          <motion.ul initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ staggerChildren: reduce ? 0 : 0.035 }}>
            {items.map(it => <motion.li key={it} variants={chip}>{it}</motion.li>)}
          </motion.ul>
        </section>
      ))}
    </div>
  )
}

// Solution areas. Two layouts over the same cards:
// - Desktop: a sticky list of the areas on the left follows the scroll (the
//   card in the middle of the screen is the current one) and jumps on click.
// - Mobile/tablet: the cards stack, each pinning just below the header while
//   the next slides over it. A card taller than the screen pins only once its
//   bottom is visible, and covered cards shrink back slightly.
export type SolutionItem = {
  id?: string
  tab: string
  title: string
  copy: string
  points: string[]
  cta: { label: string; href: string }
  image?: { src: string; alt: string }
}

const DESKTOP = '(min-width: 1025px)'

function useMedia(query: string) {
  const [match, setMatch] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

function SolutionCard({ item, i, last, active, stacked, cardRef, next }: {
  item: SolutionItem; i: number; last: boolean; active: boolean; stacked: boolean
  cardRef: RefObject<HTMLElement | null>; next?: RefObject<HTMLElement | null>
}) {
  const reduce = useReducedMotion()
  const ref = cardRef
  const [top, setTop] = useState<number | null>(null)
  // Shrinks only while the next card slides up over this one.
  const { scrollYProgress: covered } = useScroll({ target: next, offset: ['start end', 'start 120px'] })
  const scale = useTransform(covered, [0.35, 1], [1, last ? 1 : 0.95])

  useLayoutEffect(() => {
    if (!stacked || !ref.current) { setTop(null); return }
    const el = ref.current
    const measure = () => setTop(Math.min(88 + i * 12, window.innerHeight - el.offsetHeight - 16))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [stacked, i])

  return (
    <motion.article
      ref={ref}
      id={item.id} data-active={active ? '' : undefined}
      className="solution-row"
      style={stacked ? { top: top ?? 88, scale: reduce ? 1 : scale, transformOrigin: 'top center' } : undefined}
    >
      <div className="solution-row-main">
        <h2>{item.tab}</h2>
        <p className="solution-row-title">{item.title}</p>
        <p>{item.copy}</p>
        <Link href={item.cta.href} className="home-text-link">{item.cta.label}</Link>
      </div>
      <div className="solution-row-panel">
        {item.image && (
          <figure className="solution-row-media">
            <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 900px) 100vw, 420px" />
          </figure>
        )}
        <p className="solution-row-label">What we build</p>
        <ul>{item.points.map(pt => <li key={pt}><Check className="size-4 shrink-0" aria-hidden="true" />{pt}</li>)}</ul>
      </div>
    </motion.article>
  )
}

export function SolutionStack({ items, label = 'Areas' }: { items: SolutionItem[]; label?: string }) {
  const desktop = useMedia(DESKTOP)
  const reduce = useReducedMotion()
  const [refs] = useState(() => items.map(() => createRef<HTMLElement>()))
  const [active, setActive] = useState(0)

  // Desktop: the card crossing the middle of the viewport is the current one.
  useEffect(() => {
    if (!desktop) return
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(refs.findIndex(r => r.current === e.target))
    }, { rootMargin: '-45% 0px -50% 0px' })
    refs.forEach(r => r.current && io.observe(r.current))
    return () => io.disconnect()
  }, [desktop, refs])

  const jump = (i: number) => {
    const el = refs[i].current
    if (!el) return
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div className="solution-stack" data-layout={desktop ? 'split' : 'stack'}>
      {desktop && (
        <nav className="solution-nav" aria-label={label}>
          <ul>
            {items.map((it, i) => (
              <li key={it.tab}>
                <button type="button" aria-current={active === i ? 'true' : undefined} onClick={() => jump(i)}>
                  {active === i && <motion.span layoutId="solution-nav-mark" className="solution-nav-mark" transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }} />}
                  {it.tab}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="solution-rows">
        {items.map((it, i) => (
          <SolutionCard
            key={it.tab} item={it} i={i} last={i === items.length - 1} active={desktop && active === i} stacked={!desktop}
            cardRef={refs[i]} next={refs[i + 1]}
          />
        ))}
      </div>
    </div>
  )
}

// Services page hero.
export function ServicesHero() {
  return (
    <section className="svc-hero svc-hero-single shell">
      <div className="svc-hero-copy">
        <h1 className="enter" style={enter(1)}>Software and AI engineering, from first build to long-term support.</h1>
        <p className="page-lede enter" style={enter(2)}>We build web platforms, AI agents, mobile apps, and the cloud they run on for companies in the US, UK, Europe, and worldwide. One senior team owns the work from the first plan to production.</p>
        <div className="svc-hero-cta enter" style={enter(3)}>
          <Link href="/contact" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Start a project</Link>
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

export function SplitHero({ title, copy, primary, secondary, trust, watermark = false, children }: {
  /** Accepted for older call sites; no longer rendered. */
  eyebrow?: string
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
        <h1 className="enter" style={enter(1)}>{title}</h1>
        <p className="page-lede enter" style={enter(2)}>{copy}</p>
        {(primary || secondary) && (
          <div className="svc-hero-cta enter" style={enter(3)}>
            {primary && <Link href={primary.href} className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">{primary.label}</Link>}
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
