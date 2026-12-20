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
export function Logo() { return <Link href="/" className="logo-wordmark" aria-label="arcvel home"><svg className="logo-svg" viewBox="0 0 362 140" aria-hidden="true"><text x="0" y="104" textLength="300" lengthAdjust="spacingAndGlyphs" className="arc-mark-text">arcvel</text><path d="M8 124 Q 306 126 352 54" fill="none" strokeWidth="5" strokeLinecap="round" className="arc-mark-curve" /><circle cx="352" cy="54" r="7" className="arc-mark-dot" /></svg></Link> }

// Solutions, Industries, then Company. D2C is an industry, so it is listed there, and the
// commerce platforms share one section of /d2c, so they get a single link under Solutions.
const footerColumns: [string, [string, string][]][] = [
  ['Solutions', [['AI & Automation', '/solutions/ai-automation'], ['Software Engineering', '/solutions/software-engineering'], ['Mobile', '/solutions/mobile'], ['Cloud & DevOps', '/solutions/cloud-devops'], ['Commerce platforms', '/d2c#platforms']]],
  ['Industries', industryLinks.map(i => [i.title, i.href])],
  ['Company', [['About', '/about'], ['How We Work', '/about#method'], ['Hire Developers', '/recruitment'], ['Careers', '/careers'], ['Work', '/work'], ['Contact', '/contact']]],
]

export function Footer() {
  return (
    <footer className="cbf-footer">
      {/* Top dark band: Brand + 3 navigation columns */}
      <div className="cbf-top shell">
        <div className="cbf-brand">
          <div className="cbf-logo"><Logo /></div>
          <p className="cbf-label">Get in touch</p>
          <a href="mailto:business@arcvel.tech" className="cbf-email">
            business@arcvel.tech
          </a>
          <p className="cbf-addr-label">Arcvel AI Solutions</p>
          <p className="cbf-addr">
            AI-native engineering &amp; D2C commerce partner. Senior engineers working with product teams worldwide.
          </p>
        </div>

        <div className="cbf-cols">
          {footerColumns.map(([title, links]) => (
            <nav key={title} aria-label={title} className="cbf-col">
              <h2 className="cbf-col-head">{title}</h2>
              <ul>
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Full-bleed banner band: "Built for what's next." */}
      <div className="cbf-banner">
        <Image
          src="/images/footer-growth.webp"
          alt=""
          fill
          sizes="100vw"
          className="cbf-banner-img"
        />
        <div className="cbf-banner-scrim" aria-hidden="true" />
        <p className="cbf-banner-title">Built for what&rsquo;s next.</p>
      </div>

      {/* Bottom social + copyright + legal bar */}
      <div className="cbf-bottom shell">
        <div className="cbf-socials">
          <a href="https://www.instagram.com/arcvelaisolutions/" target="_blank" rel="noopener noreferrer" aria-label="arcvel on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>
          </a>
          <a href="https://www.linkedin.com/company/arcvel-ai-labs/" target="_blank" rel="noopener noreferrer" aria-label="arcvel on LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
          </a>
          <a href="https://x.com/arcveltech" target="_blank" rel="noopener noreferrer" aria-label="arcvel on X">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z"/></svg>
          </a>
        </div>

        <span className="cbf-copy">&copy; 2026 arcvel AI Solutions. All rights reserved.</span>

        <div className="cbf-legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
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
