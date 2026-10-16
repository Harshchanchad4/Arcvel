'use client'
import { MotionConfig } from 'motion/react'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Navbar } from '@/components/site-nav'
import { ChevronDown } from 'lucide-react'
import type { SiteImage } from '@/lib/images'
import { industryLinks } from '@/lib/site-data'

// Wordmark: "arcvel" with an accelerating, upward curve ending in a dot.
export function Logo() { return <Link href="/" className="logo-wordmark" aria-label="Arcvel home"><svg className="logo-svg" viewBox="0 0 362 140" aria-hidden="true"><text x="0" y="104" textLength="300" lengthAdjust="spacingAndGlyphs" className="arc-mark-text">arcvel</text><path d="M8 124 Q 306 126 352 54" fill="none" strokeWidth="5" strokeLinecap="round" className="arc-mark-curve" /><circle cx="352" cy="54" r="7" className="arc-mark-dot" /></svg></Link> }

// Solutions, Industries, then Company. D2C is an industry, so it is listed there, and the
// commerce platforms share one section of /d2c, so they get a single link under Solutions.
const footerColumns: [string, [string, string][]][] = [
  ['Solutions', [['AI & Automation', '/solutions/ai-automation'], ['Software Engineering', '/solutions/software-engineering'], ['Mobile', '/solutions/mobile'], ['Cloud & DevOps', '/solutions/cloud-devops'], ['Commerce platforms', '/d2c#platforms']]],
  ['Industries', industryLinks.map(i => [i.title, i.href])],
  ['Company', [['About', '/about'], ['How We Work', '/about#method'], ['Hire Developers', '/recruitment'], ['Careers', '/careers'], ['Work', '/work'], ['Contact', '/contact']]],
]

export function Footer() {
  // Phones show each column as an accordion (one open at a time); wider screens always show every list.
  const [open, setOpen] = useState<string | null>(null)
  const [phone, setPhone] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)')
    const sync = () => setPhone(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return <footer className="site-footer">
    <div className="shell">
      <div className="site-footer-top">
        <div className="site-footer-brand">
          <Logo />
          <p>Arcvel is an AI-native engineering company with deep D2C commerce experience. We build Shopify storefronts, AI agents, and custom software, and our senior engineers join product teams worldwide.</p>
          <div className="site-footer-reach">
            <a href="https://www.linkedin.com/company/arcvel-ai-labs/" target="_blank" rel="noopener noreferrer" className="site-footer-social" aria-label="Arcvel on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></a>
            <a href="mailto:business@arcvel.tech" className="site-footer-contact">business@arcvel.tech</a>
          </div>
        </div>
        <div className="site-footer-cols">{footerColumns.map(([title, links]) => (
          <nav key={title} aria-label={title} data-open={open === title ? '' : undefined}>
            <h2><button type="button" className="site-footer-toggle" aria-expanded={phone ? open === title : undefined} tabIndex={phone ? undefined : -1} onClick={() => setOpen(o => o === title ? null : title)}>{title}<ChevronDown aria-hidden="true" /></button></h2>
            <ul>{links.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>
        ))}</div>
      </div>
      <div className="site-footer-bottom"><span>© 2026 Arcvel AI Solutions. All rights reserved.</span><span><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link></span></div>
    </div>
  </footer>
}

// Section title with its intro beside it. `eyebrow` is accepted for older call
// sites but no longer rendered: the heading carries the meaning on its own.
export function SectionHeading({ title, copy, action }: { eyebrow?: string; title: string; copy?: string; action?: { label: string; href: string } }) {
  return <div className={`sec-head${copy || action ? '' : ' sec-head-solo'}`}><h2>{title}</h2>{(copy || action) && <div>{copy && <p>{copy}</p>}{action && <Link href={action.href} className="sec-head-link">{action.label}</Link>}</div>}</div>
}

export function PageHero({ title, copy, children }: { eyebrow?: string; title: string; copy: string; children?: React.ReactNode }) { return <section className="page-hero shell"><h1 className="text-balance enter">{title}</h1><p className="page-lede">{copy}</p>{children}</section> }

export function CTA({ title='Tell us what you’re working on.', copy='A few lines is enough. You’ll hear back from an engineer, not a salesperson.', action={ label: 'Start a conversation', href: '/contact' } }: { title?: string; copy?: string; action?: { label: string; href: string }; note?: string }) { return <section className="home-contact"><div className="shell home-contact-inner reveal"><div><h2>{title}</h2><p>{copy}</p></div><div className="home-contact-actions"><Link href={action.href} className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">{action.label}</Link><a href="mailto:business@arcvel.tech" className="home-text-link">business@arcvel.tech</a></div></div></section> }

// Wide photograph with a soft brand-tinted fade at the bottom and an optional
// caption — used to give text-heavy pages a real visual anchor.
export function PhotoBand({ image, caption, className = '' }: { image: SiteImage; caption?: string; className?: string }) { return <figure className={`photo-band ${className}`}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 1200px) 100vw, 1160px" className="photo-band-img" />{caption && <figcaption>{caption}</figcaption>}</figure> }

// A grid of cards. With a link, the whole card is clickable; three across when
// there are enough items to fill the rows.
export function CardGrid({ items }: { items: { title: string; copy: string; href?: string; label?: string; cta?: string; image?: SiteImage }[] }) {
  const cols = items.length % 3 === 0 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
  return <div className={`grid gap-5 ${cols}`}>{items.map(item => {
    const body = <>{item.image && <span className="card-media"><Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 768px) 100vw, 420px" /></span>}<h3>{item.title}</h3><p className="card-copy">{item.copy}</p>{item.href && <span className="card-link">{item.cta || 'Learn more'}</span>}</>
    return item.href
      ? <Link href={item.href} className="capability-card is-link" key={item.title}>{body}</Link>
      : <article className="capability-card" key={item.title}>{body}</article>
  })}</div>
}

// Note: .faq-item is intentionally excluded — the Faq component manages its own
// reveal in React state so open/close re-renders don't wipe an imperatively-added class.
const REVEAL_SELECTOR = '.reveal, .capability-card, .profile-card, .case-card, .booking-card, .why-item, .trust-item, .process-step, .tech-group, .overlap-banner, .role-card'

function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    const reveal = (el: Element) => el.classList.add('is-visible')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll(REVEAL_SELECTOR).forEach(reveal)
      return
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          reveal(entry.target)
          obs.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' })

    // Stagger siblings, reveal anything already on screen, and observe the rest.
    const track = (targets: HTMLElement[]) => {
      const groups = new Map<Element | null, HTMLElement[]>()
      targets.forEach(el => {
        const siblings = groups.get(el.parentElement) ?? []
        siblings.push(el)
        groups.set(el.parentElement, siblings)
      })
      groups.forEach(siblings => siblings.forEach((el, i) => {
        el.style.setProperty('--reveal-delay', `${Math.min(i, 5) * 70}ms`)
      }))
      const vh = window.innerHeight
      targets.forEach(el => {
        const r = el.getBoundingClientRect()
        if (r.top < vh && r.bottom > 0) reveal(el)
        else observer.observe(el)
      })
    }

    const initial = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR))
    track(initial)

    // Cards rendered after mount (client re-renders, Fast Refresh, lazy sections)
    // would otherwise never be observed and stay stuck at opacity 0.
    const mutations = new MutationObserver(records => {
      const added: HTMLElement[] = []
      records.forEach(r => r.addedNodes.forEach(node => {
        if (!(node instanceof HTMLElement)) return
        if (node.matches(REVEAL_SELECTOR) && !node.classList.contains('is-visible')) added.push(node)
        node.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(el => { if (!el.classList.contains('is-visible')) added.push(el) })
      }))
      if (added.length) track(added)
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    // Final safety net so initial content can never stay invisible.
    const safety = window.setTimeout(() => initial.forEach(reveal), 1200)

    return () => { observer.disconnect(); mutations.disconnect(); clearTimeout(safety) }
  }, [pathname])

  return null
}

// reducedMotion="user" lets Motion honour the OS setting itself, so components never
// branch on it during render (which caused SSR/client mismatches that left content hidden).
export function SiteShell({ children }: { children: React.ReactNode }) { return <MotionConfig reducedMotion="user"><Navbar logo={<Logo />} /><ScrollReveal />{children}<Footer /></MotionConfig> }
