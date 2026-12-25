'use client'

import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, Check, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { industryLinks } from '@/lib/site-data'

interface ServiceEntry {
  id: string
  title: string
  subtitle: string
  description: string
  href: string
  thumb: string
  highlights: string[]
  more: { label: string; href: string }[]
  caseTitle: string
  caseHref: string
  caseBg: string
}

const SERVICES: ServiceEntry[] = [
  {
    id: 'ai',
    title: 'AI & Automation',
    subtitle: 'AI agents, workflows & copilots',
    description:
      'Production AI agents and smart workflows with evals, guardrails, and logging built in — taking routine work off your support, ops, and merchandising teams.',
    href: '/solutions/ai-automation',
    thumb: 'linear-gradient(135deg, #2563eb 0%, #1e1b4b 55%, #0f172a 100%)',
    highlights: ['RAG & retrieval pipelines', 'Support & ops agents', 'Human-in-the-loop guardrails', 'Eval suites included'],
    more: [
      { label: 'AI Copilots', href: '/solutions/ai-automation#capabilities' },
      { label: 'Document AI', href: '/solutions/ai-automation#capabilities' },
      { label: 'Workflow Automation', href: '/solutions/ai-automation#capabilities' },
    ],
    caseTitle: 'AI support & merchandising agents built for real traffic',
    caseHref: '/solutions/ai-automation',
    caseBg: 'linear-gradient(180deg, rgba(15,23,42,0.25) 0%, rgba(10,11,14,0.92) 100%), radial-gradient(circle at 30% 25%, #2f5fd0 0%, #0f172a 70%)',
  },
  {
    id: 'software',
    title: 'Software Engineering',
    subtitle: 'Custom web platforms & APIs',
    description:
      'Full-stack web software, headless storefronts, and the APIs that connect your commerce stack to OMS, ERP, and 3PL systems.',
    href: '/solutions/software-engineering',
    thumb: 'linear-gradient(135deg, #3b82f6 0%, #0f172a 60%, #1e293b 100%)',
    highlights: ['Next.js headless builds', 'OMS, ERP & 3PL APIs', 'Admin & B2B portals', 'Event-driven architecture'],
    more: [
      { label: 'Web Applications', href: '/solutions/software-engineering#capabilities' },
      { label: 'API Integrations', href: '/solutions/software-engineering#capabilities' },
      { label: 'Data Modeling', href: '/solutions/software-engineering#capabilities' },
    ],
    caseTitle: 'One senior team building the software behind your store',
    caseHref: '/work',
    caseBg: 'linear-gradient(180deg, rgba(15,23,42,0.2) 0%, rgba(10,11,14,0.94) 100%), radial-gradient(circle at 70% 25%, #1d4ed8 0%, #111827 72%)',
  },
  {
    id: 'd2c',
    title: 'D2C & Shopify',
    subtitle: 'Storefronts built to convert',
    description:
      'High-converting Shopify, Fynd, Strapi, and custom D2C storefronts tailored to how fashion, beauty, food, and wellness shoppers actually buy.',
    href: '/d2c',
    thumb: 'linear-gradient(135deg, #10b981 0%, #0f766e 50%, #0f172a 100%)',
    highlights: ['Zero-downtime migrations', 'Subscription & bundle flows', 'CRO & speed optimization', 'Custom checkout & apps'],
    more: [
      { label: 'Shopify Plus', href: '/d2c#platforms' },
      { label: 'Headless Commerce', href: '/d2c#platforms' },
      { label: 'Retention & CRO', href: '/d2c' },
    ],
    caseTitle: 'How D2C brands scale revenue and repeat rate with arcvel',
    caseHref: '/d2c',
    caseBg: 'linear-gradient(180deg, rgba(15,23,42,0.2) 0%, rgba(10,11,14,0.92) 100%), radial-gradient(circle at 35% 30%, #0d9488 0%, #090d16 70%)',
  },
  {
    id: 'mobile',
    title: 'Mobile Engineering',
    subtitle: 'iOS & Android shopping apps',
    description:
      'Fast, native and cross-platform mobile apps synced with your store, payments, loyalty programs, and push notifications.',
    href: '/solutions/mobile',
    thumb: 'linear-gradient(135deg, #6366f1 0%, #312e81 55%, #09090b 100%)',
    highlights: ['iOS & Android apps', 'Real-time store sync', 'Loyalty & push offers', 'Store release & QA'],
    more: [
      { label: 'React Native', href: '/solutions/mobile#capabilities' },
      { label: 'Native iOS/Android', href: '/solutions/mobile#capabilities' },
      { label: 'App Store Launch', href: '/solutions/mobile#capabilities' },
    ],
    caseTitle: 'Apps your best customers open every single week',
    caseHref: '/solutions/mobile',
    caseBg: 'linear-gradient(180deg, rgba(15,23,42,0.25) 0%, rgba(10,11,14,0.94) 100%), radial-gradient(circle at 60% 25%, #4f46e5 0%, #0f172a 72%)',
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    subtitle: 'Infra built for sale day',
    description:
      'Autoscaling cloud architecture, CI/CD pipelines, monitoring, and security hardening so launches and traffic spikes stay uneventful.',
    href: '/solutions/cloud-devops',
    thumb: 'linear-gradient(135deg, #475569 0%, #1e293b 55%, #09090b 100%)',
    highlights: ['Autoscaling for launches', 'Zero-downtime deploys', 'Proactive observability', 'Security & cost control'],
    more: [
      { label: 'AWS & Cloudflare', href: '/solutions/cloud-devops#capabilities' },
      { label: 'CI/CD Pipelines', href: '/solutions/cloud-devops#capabilities' },
      { label: 'Monitoring', href: '/solutions/cloud-devops#capabilities' },
    ],
    caseTitle: 'Infrastructure that holds up on your biggest launch days',
    caseHref: '/solutions/cloud-devops',
    caseBg: 'linear-gradient(180deg, rgba(15,23,42,0.25) 0%, rgba(10,11,14,0.94) 100%), radial-gradient(circle at 40% 25%, #334155 0%, #090a0f 75%)',
  },
]

type OpenMenu = 'services' | 'industries' | null

export function Navbar({ logo }: { logo: ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = useState<OpenMenu>(null)
  const [activeServiceIdx, setActiveServiceIdx] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileView, setMobileView] = useState<'root' | 'services' | 'industries'>('root')
  const [overDark, setOverDark] = useState(false)
  const [scrolledPastHero, setScrolledPastHero] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const headerRef = useRef<HTMLElement>(null)

  const isActive = (href: string) => {
    const path = href.split('#')[0]
    return pathname === path || !!pathname?.startsWith(path + '/')
  }

  const showMenu = (menu: OpenMenu) => {
    window.clearTimeout(timer.current)
    setOpen(menu)
  }

  const hideMenu = (delay = 0) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(null), delay)
  }

  const closeMobile = useCallback(() => {
    setMobileOpen(false)
    setMobileView('root')
  }, [])

  useEffect(() => {
    setOpen(null)
    setMobileOpen(false)
  }, [pathname])

  // Detect whether the section directly behind the header is dark/blue or light
  useEffect(() => {
    const checkSurface = () => {
      if (pathname === '/terms' || pathname === '/privacy') {
        setOverDark(true)
        setScrolledPastHero(true)
        return
      }
      const headerY = 40
      const isThemedPage =
        pathname.startsWith('/solutions') ||
        pathname.startsWith('/industries') ||
        pathname.startsWith('/work') ||
        pathname.startsWith('/about') ||
        pathname.startsWith('/recruitment') ||
        pathname.startsWith('/careers')
      setScrolledPastHero(
        isThemedPage &&
          window.scrollY > Math.max(240, window.innerHeight * 0.6)
      )
      // Dark hero on /solutions & /industries pages -> white header
      if (isThemedPage) {
        // Dark "How we work" band on /about -> white header
        const aboutMethod = document.querySelector<HTMLElement>('.about-theme .about-method')
        if (aboutMethod) {
          const ar = aboutMethod.getBoundingClientRect()
          if (ar.top <= headerY && ar.bottom > headerY) {
            setOverDark(true)
            return
          }
        }
        // Dark hero on /solutions, /industries, /work -> white header
        const solHero = document.querySelector<HTMLElement>('.solution-theme .split-hero, .solution-theme .svc-hero, .careers-theme .careers-hero')
        if (solHero) {
          const sr = solHero.getBoundingClientRect()
          if (sr.top <= headerY && sr.bottom > headerY) {
            setOverDark(true)
            return
          }
        }
      }
      if (pathname === '/') {
        // Blue Industries section ("Where we go deep.") -> white header text/logo/CTA
        const industries = document.querySelector<HTMLElement>('.home-industries')
        if (industries) {
          const ir = industries.getBoundingClientRect()
          if (ir.top <= headerY && ir.bottom > headerY) {
            setOverDark(true)
            return
          }
        }
        // Praella dark capabilities showcase -> white header text/logo/CTA
        const capabilities = document.querySelector<HTMLElement>('.pproj-scroll')
        if (capabilities) {
          const cr = capabilities.getBoundingClientRect()
          if (cr.top <= headerY && cr.bottom > headerY) {
            setOverDark(true)
            return
          }
        }
        // Dark "Our company pillars" sliding panel -> white header while dark panel is under header
        const pillars = document.querySelector<HTMLElement>('.pwipe-scroll')
        if (pillars) {
          const pr = pillars.getBoundingClientRect()
          if (pr.top <= headerY && pr.bottom > headerY) {
            const maxScroll = Math.max(1, pillars.offsetHeight - window.innerHeight)
            const progress = Math.min(1, Math.max(0, -pr.top / maxScroll))
            setOverDark(progress < 0.56)
            return
          }
        }
        // Dark footer -> white header
        const footerEl = document.querySelector<HTMLElement>('.cbf-footer')
        if (footerEl) {
          const fr = footerEl.getBoundingClientRect()
          if (fr.top <= headerY && fr.bottom > headerY) {
            setOverDark(true)
            return
          }
        }
        // Dark "From first call to working software" project-flow panel -> white header
        const flowPanel = document.querySelector<HTMLElement>('.hf')
        if (flowPanel) {
          const fr = flowPanel.getBoundingClientRect()
          if (fr.top <= headerY && fr.bottom > headerY) {
            setOverDark(true)
            return
          }
        }
        // Dark "Experience that travels." carousel section -> white header
        const workCarousel = document.querySelector<HTMLElement>('.cbcar-section')
        if (workCarousel) {
          const wr = workCarousel.getBoundingClientRect()
          if (wr.top <= headerY && wr.bottom > headerY) {
            setOverDark(true)
            return
          }
        }
        // Dark hero Stages 1 & 2 (progress < 0.62)
        const hero = document.querySelector<HTMLElement>('.hs-scroll')
        if (hero) {
          const rect = hero.getBoundingClientRect()
          const maxScroll = Math.max(1, hero.offsetHeight - window.innerHeight)
          const progress = Math.min(1, Math.max(0, -rect.top / maxScroll))
          if (rect.bottom > headerY) {
            setOverDark(progress < 0.62)
            return
          }
        }
      }
      setOverDark(false)
    }
    checkSurface()
    window.addEventListener('scroll', checkSurface, { passive: true })
    window.addEventListener('resize', checkSurface)
    return () => {
      window.removeEventListener('scroll', checkSurface)
      window.removeEventListener('resize', checkSurface)
    }
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const activeService = SERVICES[activeServiceIdx] ?? SERVICES[0]

  return (
    <>
      <header
        ref={headerRef}
        className={`cb-header ${overDark ? 'header-dark' : 'header-light'} ${pathname === '/' ? 'home-header' : ''} ${pathname === '/about' ? 'about-header' : ''} ${pathname === '/terms' || pathname === '/privacy' ? 'legal-header' : ''} ${scrolledPastHero ? 'is-scrolled' : ''}`}
        onMouseLeave={() => hideMenu(160)}
        onMouseEnter={() => window.clearTimeout(timer.current)}
      >
        <div className="shell cb-header-bar">
          <div className="cb-logo">{logo}</div>

          <nav className="cb-pill" aria-label="Primary">
            <button
              type="button"
              className={`cb-pill-item ${open === 'services' || isActive('/services') || isActive('/solutions') ? 'is-active' : ''}`}
              aria-expanded={open === 'services'}
              aria-controls="cb-services-mega"
              onMouseEnter={() => showMenu('services')}
              onClick={() => setOpen((m) => (m === 'services' ? null : 'services'))}
            >
              Services
            </button>

            <div className="cb-dropdown-anchor" onMouseEnter={() => showMenu('industries')}>
              <button
                type="button"
                className={`cb-pill-item ${open === 'industries' || isActive('/industries') ? 'is-active' : ''}`}
                aria-expanded={open === 'industries'}
                aria-controls="cb-industries-menu"
                onClick={() => setOpen((m) => (m === 'industries' ? null : 'industries'))}
              >
                Industries
              </button>

              <AnimatePresence>
                {open === 'industries' && (
                  <motion.div
                    id="cb-industries-menu"
                    className="cb-sub-menu"
                    role="region"
                    aria-label="Industries menu"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {industryLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="cb-sub-link"
                        onClick={() => setOpen(null)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/work"
              className={`cb-pill-item ${isActive('/work') ? 'is-active' : ''}`}
              onMouseEnter={() => hideMenu(80)}
            >
              Work
            </Link>

            <Link
              href="/about"
              className={`cb-pill-item ${isActive('/about') ? 'is-active' : ''}`}
              onMouseEnter={() => hideMenu(80)}
            >
              About
            </Link>

            <Link
              href="/recruitment"
              className={`cb-pill-item ${isActive('/recruitment') ? 'is-active' : ''}`}
              onMouseEnter={() => hideMenu(80)}
            >
              Hire Developers
            </Link>

            <Link
              href="/careers"
              className={`cb-pill-item ${isActive('/careers') ? 'is-active' : ''}`}
              onMouseEnter={() => hideMenu(80)}
            >
              Careers
            </Link>
          </nav>

          <div className="cb-right">
            <a href="mailto:business@arcvel.tech" className="cb-email">
              business@arcvel.tech
            </a>
            <Link href="/contact" className="cb-contact-btn">
              Contact Us
            </Link>
            <button
              type="button"
              className="cb-mobile-trigger"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {/* Full-width Craftberry-style Services Mega Menu */}
        <AnimatePresence>
          {open === 'services' && (
            <motion.div
              id="cb-services-mega"
              className="cb-mega"
              role="region"
              aria-label="Services menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="shell cb-mega-grid">
                {/* Left column: service list with square visual thumbnails */}
                <div className="cb-mega-list">
                  {SERVICES.map((svc, i) => (
                    <Link
                      key={svc.id}
                      href={svc.href}
                      className={`cb-mega-item ${i === activeServiceIdx ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveServiceIdx(i)}
                      onFocus={() => setActiveServiceIdx(i)}
                      onClick={() => setOpen(null)}
                    >
                      <span className="cb-mega-thumb" style={{ background: svc.thumb }} aria-hidden="true" />
                      <span className="cb-mega-item-text">
                        <strong>{svc.title}</strong>
                        <small>{svc.subtitle}</small>
                      </span>
                      <ArrowRight className="cb-mega-arrow" aria-hidden="true" />
                    </Link>
                  ))}
                </div>

                {/* Center column: active service detail card + more pills */}
                <div className="cb-mega-center">
                  <div className="cb-mega-card">
                    <div className="cb-mega-card-head">
                      <h3>{activeService.title}</h3>
                      <ArrowRight className="cb-mega-card-arrow" aria-hidden="true" />
                    </div>
                    <p>{activeService.description}</p>
                    <div className="cb-mega-checks">
                      {activeService.highlights.map((h) => (
                        <span key={h} className="cb-mega-check">
                          <Check aria-hidden="true" />
                          {h}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={activeService.href}
                      className="cb-mega-view-btn"
                      onClick={() => setOpen(null)}
                    >
                      View Service
                    </Link>
                  </div>

                  <div className="cb-mega-more">
                    <p className="cb-mega-more-label">More ways to build</p>
                    <div className="cb-mega-more-pills">
                      {activeService.more.map((m) => (
                        <Link
                          key={m.label}
                          href={m.href}
                          className="cb-mega-more-pill"
                          onClick={() => setOpen(null)}
                        >
                          {m.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right column: tall visual feature card */}
                <Link
                  href={activeService.caseHref}
                  className="cb-mega-case"
                  style={{ background: activeService.caseBg }}
                  onClick={() => setOpen(null)}
                >
                  <span className="cb-mega-case-title">{activeService.caseTitle}</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="cb-mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeMobile}
          >
            <motion.div
              className="cb-mobile-sheet"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* White top bar: X + logo + dark Contact Us */}
              <div className="cb-mobile-bar">
                <div className="cb-mobile-bar-left">
                  <button
                    type="button"
                    className="cb-mobile-x"
                    aria-label="Close menu"
                    onClick={closeMobile}
                  >
                    <X aria-hidden="true" />
                  </button>
                  <div className="cb-mobile-logo">{logo}</div>
                </div>
                <Link href="/contact" className="cb-mobile-bar-cta" onClick={closeMobile}>
                  Contact Us
                </Link>
              </div>

              {/* Dark menu sheet */}
              <nav className="cb-mobile-body" aria-label="Mobile navigation">
                {mobileView === 'root' && (
                  <>
                    <button
                      type="button"
                      className="cb-mobile-row"
                      onClick={() => setMobileView('services')}
                    >
                      <span>Services</span>
                      <ChevronRight aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="cb-mobile-row"
                      onClick={() => setMobileView('industries')}
                    >
                      <span>Industries</span>
                      <ChevronRight aria-hidden="true" />
                    </button>
                    <Link href="/work" className="cb-mobile-row" onClick={closeMobile}>
                      <span>Work</span>
                    </Link>
                    <Link href="/about" className="cb-mobile-row" onClick={closeMobile}>
                      <span>About</span>
                    </Link>
                    <Link href="/recruitment" className="cb-mobile-row" onClick={closeMobile}>
                      <span>Hire Developers</span>
                    </Link>
                    <Link href="/careers" className="cb-mobile-row" onClick={closeMobile}>
                      <span>Careers</span>
                    </Link>
                  </>
                )}

                {mobileView === 'services' && (
                  <>
                    <button
                      type="button"
                      className="cb-mobile-back"
                      onClick={() => setMobileView('root')}
                    >
                      <ChevronLeft aria-hidden="true" />
                      <span>Services</span>
                    </button>
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.id}
                        href={svc.href}
                        className="cb-mobile-row"
                        onClick={closeMobile}
                      >
                        <span>{svc.title}</span>
                      </Link>
                    ))}
                  </>
                )}

                {mobileView === 'industries' && (
                  <>
                    <button
                      type="button"
                      className="cb-mobile-back"
                      onClick={() => setMobileView('root')}
                    >
                      <ChevronLeft aria-hidden="true" />
                      <span>Industries</span>
                    </button>
                    {industryLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="cb-mobile-row"
                        onClick={closeMobile}
                      >
                        <span>{item.title}</span>
                      </Link>
                    ))}
                  </>
                )}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
