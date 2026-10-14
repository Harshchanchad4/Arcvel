'use client'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronRight, Menu, X, Sparkles, Code2, Smartphone, Cloud, Landmark, HeartPulse, Layers, ShoppingCart, Truck, Briefcase, type LucideIcon } from 'lucide-react'
import { solutionLinks, industryLinks } from '@/lib/site-data'
import type { SiteImage } from '@/lib/images'

// Icon per dropdown destination — keyed by href so Solutions and Industries both resolve.
const navIcons: Record<string, LucideIcon> = {
  '/solutions/ai-automation': Sparkles,
  '/solutions/software-engineering': Code2,
  '/solutions/mobile': Smartphone,
  '/solutions/cloud-devops': Cloud,
  '/industries/fintech': Landmark,
  '/industries/healthcare': HeartPulse,
  '/industries/saas-startups': Layers,
  '/d2c': ShoppingCart,
  '/industries/logistics': Truck,
  '/industries/professional-services': Briefcase,
}

export const navItems: { label: string; href: string; children?: { title: string; href: string; copy: string }[] }[] = [
  { label: 'Services', href: '/services' },
  { label: 'Solutions', href: '/solutions', children: solutionLinks },
  { label: 'Industries', href: '/industries', children: industryLinks },
  { label: 'Hire Developers', href: '/recruitment' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
]

// Wordmark: "arcvel" with an accelerating, upward curve ending in a dot.
export function Logo() { return <Link href="/" className="logo-wordmark" aria-label="Arcvel home"><svg className="logo-svg" viewBox="0 0 362 140" aria-hidden="true"><text x="0" y="104" textLength="300" lengthAdjust="spacingAndGlyphs" className="arc-mark-text">arcvel</text><path d="M8 124 Q 306 126 352 54" fill="none" strokeWidth="5" strokeLinecap="round" className="arc-mark-curve" /><circle cx="352" cy="54" r="7" className="arc-mark-dot" /></svg></Link> }

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openSection, setOpenSection] = useState<string | null>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + '/')

  // Close the mobile menu whenever the route changes (back/forward included).
  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open. Start with every section
  // collapsed, and reset back to collapsed whenever the menu closes.
  useEffect(() => {
    if (!open) { setOpenSection(null); return }
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])

  return <header className={`site-nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
    <div className="shell flex h-18 items-center justify-between"><Logo /><nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">{navItems.map(({ label, href, children }) => children ? (
      <div className="nav-item-has-children" key={href}>
        <Link href={href} aria-current={isActive(href) ? 'page' : undefined} className={isActive(href) ? 'nav-link-active' : ''}>{label} <ChevronDown className="nav-caret" aria-hidden="true" /></Link>
        <div className="nav-dropdown"><div className="nav-dropdown-panel">
          <div className="nav-dropdown-grid">{children.map(c => { const Icon = navIcons[c.href] ?? ChevronRight; return (
            <Link key={c.href} href={c.href} className="nav-dropdown-item"><span className="nav-dropdown-icon"><Icon className="size-[18px]" aria-hidden="true" /></span><span className="nav-dropdown-text"><span>{c.title}</span><small>{c.copy}</small></span></Link>
          )})}</div>
          <Link href="/contact" className="nav-dropdown-cta"><strong>Tell us what you&apos;re building.</strong><p>Share the problem and we&apos;ll map the right approach.</p><span className="card-link mt-0!">Get in touch</span></Link>
          <div className="nav-dropdown-foot"><span>Not sure where you fit? We&apos;ll help you scope it.</span><Link href={href} className="card-link mt-0!">View all {label.toLowerCase()}</Link></div>
        </div></div>
      </div>
    ) : <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined} className={isActive(href) ? 'nav-link-active' : ''}>{label}</Link>)}</nav><div className="hidden lg:block"><Link href="/contact" className="button-primary inline-flex min-h-10 items-center rounded-sm px-4 py-2 text-sm">Let&apos;s Talk</Link></div><button ref={toggleRef} className="menu-toggle inline-flex size-10 shrink-0 items-center justify-center rounded-sm border border-border lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}><AnimatePresence mode="wait" initial={false}><motion.span key={open ? 'x' : 'm'} className="grid place-items-center" initial={{ opacity: 0, rotate: -45 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 45 }} transition={{ duration: 0.16 }}>{open ? <X /> : <Menu />}</motion.span></AnimatePresence></button></div>
    <AnimatePresence>{open && <motion.nav key="mobile-menu" className="mobile-menu border-t border-border lg:hidden" aria-label="Mobile primary" initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.6 }} animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }} exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }} transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}>
      <ul className="mobile-nav-list">{navItems.map(({ label, href, children }, i) => {
        const rowActive = isActive(href)
        if (!children) return (
          <li className="mobile-nav-row" key={href} style={{ animationDelay: `${i * 45}ms` }}>
            <Link href={href} aria-current={rowActive ? 'page' : undefined} className={`mobile-nav-link ${rowActive ? 'is-active' : ''}`} onClick={() => setOpen(false)}>
              <span className="mobile-nav-label">{label}</span><ChevronRight className="mobile-nav-go" aria-hidden="true" />
            </Link>
          </li>
        )
        const expanded = openSection === href
        return (
          <li className={`mobile-nav-row ${expanded ? 'is-expanded' : ''}`} key={href} style={{ animationDelay: `${i * 45}ms` }}>
            <div className="mobile-nav-head">
              <Link href={href} aria-current={rowActive ? 'page' : undefined} className={`mobile-nav-link ${rowActive ? 'is-active' : ''}`} onClick={() => setOpen(false)}>
                <span className="mobile-nav-label">{label}</span>
              </Link>
              <button type="button" className="mobile-nav-toggle" aria-expanded={expanded} aria-label={`${expanded ? 'Collapse' : 'Expand'} ${label}`} onClick={() => setOpenSection(expanded ? null : href)}>
                <ChevronDown className="mobile-nav-chevron" aria-hidden="true" />
              </button>
            </div>
            <div className="mobile-nav-sub" data-open={expanded}>
              <div className="mobile-nav-sub-inner">{children.map(c => { const Icon = navIcons[c.href] ?? ChevronRight; return (
                <Link key={c.href} href={c.href} className={`mobile-nav-child ${isActive(c.href) ? 'is-active' : ''}`} onClick={() => setOpen(false)}>
                  <span className="mobile-nav-child-icon"><Icon className="size-[17px]" aria-hidden="true" /></span><span>{c.title}</span>
                </Link>
              )})}</div>
            </div>
          </li>
        )
      })}</ul>
      <Link href="/contact" onClick={() => setOpen(false)} className="button-primary mobile-nav-cta inline-flex min-h-12 items-center justify-center rounded-sm px-4 py-2 text-sm" style={{ animationDelay: `${navItems.length * 45}ms` }}>Let&apos;s Talk</Link>
    </motion.nav>}</AnimatePresence>
  </header>
}

function FooterAccordion({ title, links }: { title: string; links: [string, string][] }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="footer-col footer-accordion">
      <button type="button" className="footer-accordion-trigger" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className="footer-label">{title}</span>
        <ChevronDown className="footer-accordion-icon" aria-hidden="true" />
      </button>
      <div className="footer-accordion-panel" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
        <div className="footer-accordion-inner">{links.map(([l, h]) => /^(mailto:|https?:|#)/.test(h)
          ? <a key={h} href={h} className="footer-link" {...(h === '#' ? { onClick: (e: React.MouseEvent) => e.preventDefault(), 'aria-label': `${l} placeholder` } : {})}><span>{l}</span></a>
          : <Link key={h} href={h} className="footer-link"><span>{l}</span></Link>)}</div>
      </div>
    </div>
  )
}

export function Footer() { return <footer className="footer"><div className="shell"><div className="footer-grid grid gap-10 border-b border-border pb-10 md:grid-cols-[1.5fr_repeat(3,1fr)]"><div className="footer-brand"><Logo /><p className="mt-4 max-w-xs text-sm text-muted-foreground">Engineering for D2C brands and product teams: storefronts, AI agents, and web platforms.</p></div><FooterAccordion title="Company" links={[['About', '/about'], ['How We Work', '/about#method'], ['Hire Developers', '/recruitment'], ['Careers', '/careers'], ['Work', '/work'], ['Contact', '/contact']]} /><FooterAccordion title="Solutions" links={[['D2C Brands', '/d2c'], ['AI & Automation', '/solutions/ai-automation'], ['Software Engineering', '/solutions/software-engineering'], ['Mobile', '/solutions/mobile'], ['Cloud & DevOps', '/solutions/cloud-devops']]} /><FooterAccordion title="Connect" links={[['business@arcvel.tech', 'mailto:business@arcvel.tech'], ['Start a project', '/contact']]} /></div><div className="flex flex-col items-center gap-3 pt-6 text-center text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:text-left"><span>© 2026 Arcvel AI Solutions. All rights reserved.</span><span className="footer-legal flex gap-5"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link></span></div></div></footer> }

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
export function SiteShell({ children }: { children: React.ReactNode }) { return <MotionConfig reducedMotion="user"><Navbar /><ScrollReveal />{children}<Footer /></MotionConfig> }
