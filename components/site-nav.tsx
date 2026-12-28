'use client'

import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, Building2, Check, ChevronLeft, ChevronRight, Cloud, Code2, Factory, Plane, Rocket, Smartphone, Store, Truck, Workflow, X, type LucideIcon } from 'lucide-react'
import { industryLinks } from '@/lib/site-data'

const industryIcons: Record<string, LucideIcon> = {
  '/d2c': Store,
  '/industries/crm-development': Factory,
  '/industries/travel': Plane,
  '/industries/saas-startups': Rocket,
  '/industries/logistics': Truck,
  '/industries/professional-services': Building2,
}

function IndustryLabel({ href, title }: { href: string; title: string }) {
  const Icon = industryIcons[href] ?? Building2
  return (
    <span className="cb-industry-label">
      <Icon aria-hidden="true" />
      <span>{title}</span>
    </span>
  )
}

interface ServiceEntry {
  id: string
  title: string
  subtitle: string
  description: string
  href: string
  image: string
  icon: LucideIcon
  highlights: string[]
  more: { label: string; href: string }[]
  caseTitle: string
  caseHref: string
}

const SERVICES: ServiceEntry[] = [
  {
    id: 'ai',
    title: 'AI & Automation',
    subtitle: 'AI agents, workflows & copilots',
    description:
      'Production AI agents and smart workflows with evals, guardrails, and logging built in — taking routine work off your support, ops, and merchandising teams.',
    href: '/solutions/ai-automation',
    image: '/images/service-menu/ai.webp',
    icon: Workflow,
    highlights: ['RAG & retrieval pipelines', 'Support & ops agents', 'Human-in-the-loop guardrails', 'Eval suites included'],
    more: [
      { label: 'AI Copilots', href: '/solutions/ai-automation#capabilities' },
      { label: 'Document AI', href: '/solutions/ai-automation#capabilities' },
      { label: 'Workflow Automation', href: '/solutions/ai-automation#capabilities' },
    ],
    caseTitle: 'AI support & merchandising agents built for real traffic',
    caseHref: '/solutions/ai-automation',
  },
  {
    id: 'software',
    title: 'Software Engineering',
    subtitle: 'Custom web platforms & APIs',
    description:
      'Full-stack web software, headless storefronts, and the APIs that connect your commerce stack to OMS, ERP, and 3PL systems.',
    href: '/solutions/software-engineering',
    image: '/images/service-menu/software.webp',
    icon: Code2,
    highlights: ['Next.js headless builds', 'OMS, ERP & 3PL APIs', 'Admin & B2B portals', 'Event-driven architecture'],
    more: [
      { label: 'Web Applications', href: '/solutions/software-engineering#capabilities' },
      { label: 'API Integrations', href: '/solutions/software-engineering#capabilities' },
      { label: 'Data Modeling', href: '/solutions/software-engineering#capabilities' },
    ],
    caseTitle: 'One senior team building the software behind your store',
    caseHref: '/work',
  },
  {
    id: 'd2c',
    title: 'D2C & Shopify',
    subtitle: 'Storefronts built to convert',
    description:
      'High-converting Shopify, Fynd, Strapi, and custom D2C storefronts tailored to how fashion, beauty, food, and wellness shoppers actually buy.',
    href: '/d2c',
    image: '/images/service-menu/d2c.webp',
    icon: Store,
    highlights: ['Zero-downtime migrations', 'Subscription & bundle flows', 'CRO & speed optimization', 'Custom checkout & apps'],
    more: [
      { label: 'Shopify Plus', href: '/d2c#platforms' },
      { label: 'Headless Commerce', href: '/d2c#platforms' },
      { label: 'Retention & CRO', href: '/d2c' },
    ],
    caseTitle: 'How D2C brands scale revenue and repeat rate with arcvel',
    caseHref: '/d2c',
  },
  {
    id: 'mobile',
    title: 'Mobile Engineering',
    subtitle: 'iOS & Android shopping apps',
    description:
      'Fast, native and cross-platform mobile apps synced with your store, payments, loyalty programs, and push notifications.',
    href: '/solutions/mobile',
    image: '/images/service-menu/mobile.webp',
    icon: Smartphone,
    highlights: ['iOS & Android apps', 'Real-time store sync', 'Loyalty & push offers', 'Store release & QA'],
    more: [
      { label: 'React Native', href: '/solutions/mobile#capabilities' },
      { label: 'Native iOS/Android', href: '/solutions/mobile#capabilities' },
      { label: 'App Store Launch', href: '/solutions/mobile#capabilities' },
    ],
    caseTitle: 'Apps your best customers open every single week',
    caseHref: '/solutions/mobile',
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    subtitle: 'Infra built for sale day',
    description:
      'Autoscaling cloud architecture, CI/CD pipelines, monitoring, and security hardening so launches and traffic spikes stay uneventful.',
    href: '/solutions/cloud-devops',
    image: '/images/service-menu/cloud.webp',
    icon: Cloud,
    highlights: ['Autoscaling for launches', 'Zero-downtime deploys', 'Proactive observability', 'Security & cost control'],
    more: [
      { label: 'AWS & Cloudflare', href: '/solutions/cloud-devops#capabilities' },
      { label: 'CI/CD Pipelines', href: '/solutions/cloud-devops#capabilities' },
      { label: 'Monitoring', href: '/solutions/cloud-devops#capabilities' },
    ],
    caseTitle: 'Infrastructure that holds up on your biggest launch days',
    caseHref: '/solutions/cloud-devops',
  },
]

type OpenMenu = 'services' | 'industries' | null

export function Navbar({ logo }: { logo: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState<OpenMenu>(null)
  const [activeServiceIdx, setActiveServiceIdx] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileView, setMobileView] = useState<'root' | 'services' | 'industries'>('root')
  const [overDark, setOverDark] = useState(false)
  const [scrolledPastHero, setScrolledPastHero] = useState(false)
  const [heroBound, setHeroBound] = useState(false)
  const [scrollingDown, setScrollingDown] = useState(false)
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
    setScrollingDown(false)
  }, [pathname])

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(
      'main :is([data-nav-hero], .hs-scroll, .split-hero, .svc-hero, .page-hero, .about-banner, .careers-hero, .case-hero)'
    )
    const heroIsDark = hero?.matches(
      '.solution-theme :is(.split-hero, .svc-hero), .d2c-hero, .work-hero, .careers-theme .careers-hero, .about-banner, .case-hero'
    )

    const homeShowcase = hero?.classList.contains('hs-scroll') ? hero : null
    setHeroBound(Boolean(hero))

    const checkSurface = () => {
      const heroBottom = hero?.getBoundingClientRect().bottom ?? 0
      const headerHeight = headerRef.current?.offsetHeight ?? 0
      const pastHero = hero?.hasAttribute('data-past-banners') ||
        (window.scrollY > 0 && heroBottom <= headerHeight)
      setScrolledPastHero(pastHero)
      setOverDark(pastHero || Boolean(heroIsDark) || Boolean(homeShowcase))
    }

    let lastScrollY = Math.max(0, window.scrollY)
    let downwardDistance = 0
    const onScroll = () => {
      const scrollY = Math.max(0, window.scrollY)
      const delta = scrollY - lastScrollY

      if (delta < 0 || scrollY === 0) {
        downwardDistance = 0
        setScrollingDown(false)
      } else if (delta > 0 && downwardDistance < 8) {
        downwardDistance += delta
        if (downwardDistance >= 8) setScrollingDown(true)
      }
      lastScrollY = scrollY

      checkSurface()
    }

    const measureHeader = () => {
      if (homeShowcase && headerRef.current) {
        homeShowcase.style.setProperty('--hs-header-height', `${headerRef.current.offsetHeight}px`)
      }
      checkSurface()
    }

    const stageObserver = new MutationObserver(checkSurface)
    if (homeShowcase) {
      stageObserver.observe(homeShowcase, { attributeFilter: ['data-past-banners'] })
    }

    measureHeader()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', checkSurface)
    const observer = new ResizeObserver(measureHeader)
    if (hero) observer.observe(hero)
    if (headerRef.current) observer.observe(headerRef.current)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', checkSurface)
      observer.disconnect()
      stageObserver.disconnect()
      homeShowcase?.style.removeProperty('--hs-header-height')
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
  const hideHeader = scrollingDown && scrolledPastHero && !open && !mobileOpen

  return (
    <>
      <header
        ref={headerRef}
        className={`cb-header ${overDark ? 'header-dark' : 'header-light'} ${pathname === '/about' ? 'about-header' : ''} ${scrolledPastHero ? 'is-scrolled' : ''} ${!heroBound && hideHeader ? 'is-scrolling-down' : ''}`}
        data-hero-header={heroBound && !scrolledPastHero ? '' : undefined}
        data-past-hero={heroBound && hideHeader ? '' : undefined}
        inert={heroBound && hideHeader}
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
              onClick={() => router.push(SERVICES[0].href)}
            >
              Services
            </button>

            <div className="cb-dropdown-anchor" onMouseEnter={() => showMenu('industries')}>
              <button
                type="button"
                className={`cb-pill-item ${open === 'industries' || isActive('/industries') ? 'is-active' : ''}`}
                aria-expanded={open === 'industries'}
                aria-controls="cb-industries-menu"
                onClick={() => router.push(industryLinks[0].href)}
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
                        <IndustryLabel href={item.href} title={item.title} />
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
              href="/blogs"
              className={`cb-pill-item ${isActive('/blogs') ? 'is-active' : ''}`}
              aria-current={isActive('/blogs') ? 'page' : undefined}
              onMouseEnter={() => hideMenu(80)}
            >
              Insights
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
                      <span className="cb-mega-thumb" aria-hidden="true"><svc.icon /></span>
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
                  style={{ backgroundImage: `url("${activeService.image}")` }}
                  onClick={() => setOpen(null)}
                >
                  <span className="cb-mega-case-title">{activeService.caseTitle}</span>
                  <span className="cb-mega-case-arrow" aria-hidden="true"><ArrowRight /></span>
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
                    <Link href="/blogs" className="cb-mobile-row" aria-current={isActive('/blogs') ? 'page' : undefined} onClick={closeMobile}>
                      <span>Insights</span>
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
                        <IndustryLabel href={item.href} title={item.title} />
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
