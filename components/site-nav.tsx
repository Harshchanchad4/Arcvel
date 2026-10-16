'use client'
import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, BrainCircuit, Briefcase, Bug, Building2, GraduationCap, Workflow, ShoppingBag, FileText, Store, Blocks, ChevronDown, ChevronRight, Cloud, Code2, Database, HeartPulse, Landmark, Layers,
  Menu, PenTool, RefreshCw, Rocket, Server, ShieldCheck, ShoppingCart, Smartphone, Sparkles, Truck, Users, Wrench, X, type LucideIcon,
} from 'lucide-react'
import { navItems, type NavGroup, type NavItem, type NavPromo } from '@/lib/nav'

// Icon per menu group, keyed by label (several service groups share one href).
const groupIcons: Record<string, LucideIcon> = {
  'AI Agents & Agentic Automation': Sparkles,
  'Web & Software Engineering': Code2,
  'Software Engineering': Code2,
  'Mobile Engineering': Smartphone,
  'Backend & API Engineering': Server,
  'Data Engineering & Analytics': Database,
  'Cloud & DevOps': Cloud,
  'Product Development': Rocket,
  'Technology Modernization': RefreshCw,
  'Maintenance & Scaling': Wrench,
  'D2C & E-commerce': ShoppingCart,
  'D2C & E-commerce Brands': ShoppingCart,
  'Fintech & Financial Services': Landmark,
  'Healthcare & Health Tech': HeartPulse,
  'SaaS & Startups': Layers,
  'Logistics & Supply Chain': Truck,
  'Professional Services': Briefcase,
  'AI, Data & ML': BrainCircuit,
  'Cloud, DevOps & Security': ShieldCheck,
  'Product & Design': PenTool,
  'Engineering Leadership': Users,
  'QA & Support': Bug,
  Shopify: ShoppingBag,
  Strapi: FileText,
  Fynd: Store,
  'Custom commerce': Blocks,
  'About Arcvel': Building2,
  'How we work': Workflow,
  'Start your career with us': GraduationCap,
}
const GroupIcon = ({ label }: { label: string }) => { const Icon = groupIcons[label] ?? ChevronRight; return <span className="mega-group-icon"><Icon aria-hidden="true" /></span> }

const isPage = (href: string) => !href.includes('#')

export function Navbar({ logo }: { logo: ReactNode }) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState<number | null>(null) // desktop: index of the open mega panel
  const [group, setGroup] = useState(0) // desktop: highlighted group inside it
  const [mobileOpen, setMobileOpen] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const headerRef = useRef<HTMLElement>(null)
  const triggers = useRef<(HTMLButtonElement | null)[]>([])

  const isActive = (href: string) => { const path = href.split('#')[0]; return pathname === path || !!pathname?.startsWith(path + '/') }

  const openMenu = (i: number) => { window.clearTimeout(timer.current); if (menu !== i) setGroup(0); setMenu(i) }
  const closeMenu = (delay = 0) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setMenu(null), delay) }
  const closeMobile = useCallback(() => setMobileOpen(false), [])

  useEffect(() => { setMenu(null); setMobileOpen(false) }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape returns focus to the trigger; a tap outside (touch laptops) closes the panel.
  useEffect(() => {
    if (menu === null) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { triggers.current[menu]?.focus(); setMenu(null) } }
    const onDown = (e: PointerEvent) => { if (!headerRef.current?.contains(e.target as Node)) setMenu(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [menu])

  const current = menu !== null ? navItems[menu] : null

  return <>
    <header ref={headerRef} className={`site-nav ${scrolled ? 'is-scrolled' : ''} ${pathname === '/' && !scrolled ? 'on-dark' : ''}`} onMouseLeave={() => closeMenu(160)} onMouseEnter={() => window.clearTimeout(timer.current)}>
      <div className="shell nav-bar">
        {logo}
        <nav className="nav-pill flex" aria-label="Primary">
          {navItems.map((item, i) => item.groups
            ? <button key={item.href} ref={el => { triggers.current[i] = el }} type="button" className={`nav-trigger ${isActive(item.href) ? 'is-current' : ''}`} aria-expanded={menu === i} aria-controls="mega-panel"
                onMouseEnter={() => openMenu(i)} onClick={() => menu === i ? setMenu(null) : openMenu(i)}>
                {item.label}<ChevronDown className="nav-caret" aria-hidden="true" />
              </button>
            : <Link key={item.href} href={item.href} className={`nav-trigger ${isActive(item.href) ? 'is-current' : ''}`} aria-current={isActive(item.href) ? 'page' : undefined} onMouseEnter={() => closeMenu(120)}>{item.label}</Link>)}
        </nav>
        <Link href="/contact" className="nav-cta">Get in touch</Link>
        <button type="button" className="menu-toggle" aria-label="Open menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}><Menu aria-hidden="true" /></button>
      </div>

      <AnimatePresence>{current?.groups && (
        <motion.div key="mega" id="mega-panel" className="mega" role="region" aria-label={`${current.label} menu`}
          initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}>
          <div className="shell"><MegaPanel item={current} group={group} setGroup={setGroup} onNavigate={() => setMenu(null)} /></div>
        </motion.div>
      )}</AnimatePresence>
    </header>

    <AnimatePresence>{mobileOpen && <MobileMenu pathname={pathname} isActive={isActive} onClose={closeMobile} />}</AnimatePresence>
  </>
}

function MegaPanel({ item, group, setGroup, onNavigate }: { item: NavItem; group: number; setGroup: (i: number) => void; onNavigate: () => void }) {
  const groups = item.groups ?? []
  const active = groups[group] ?? groups[0]
  // Menus whose groups have no links of their own (About) get a single row of cards.
  if (groups.every(g => g.links.length === 0)) return (
    <div className="mega-card">
      <div className="mega-body is-simple">
        <div>
          <Link href={item.href} className="mega-eyebrow" onClick={onNavigate}>{item.label}</Link>
          <ul className="mega-tiles">{groups.map(g => (
            <li key={g.label}>
              <Link href={g.href} className="mega-tile" onClick={onNavigate}>
                <GroupIcon label={g.label} /><strong>{g.label}</strong>{g.copy && <span>{g.copy}</span>}
                <span className="mega-tile-go">Explore<ArrowRight aria-hidden="true" /></span>
              </Link>
            </li>
          ))}</ul>
        </div>
        {item.promo && <PromoCard promo={item.promo} onNavigate={onNavigate} />}
      </div>
    </div>
  )
  return (
    <div className="mega-card">
      <div className="mega-body">
        <div className="mega-groups">
          <Link href={item.href} className="mega-eyebrow" onClick={onNavigate}>{item.label}</Link>
          <ul>{groups.map((g, i) => (
            <li key={g.label}>
              <Link href={g.href} className="mega-group" data-active={i === group ? '' : undefined} onMouseEnter={() => setGroup(i)} onFocus={() => setGroup(i)} onClick={onNavigate}>
                <GroupIcon label={g.label} /><span>{g.label}</span><ChevronRight className="mega-group-go" aria-hidden="true" />
              </Link>
            </li>
          ))}</ul>
        </div>
        <motion.div key={active.label} className="mega-links" initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
          <p className="mega-eyebrow">{active.label}</p>
          <ul>{active.links.map(l => <li key={l.label}><Link href={l.href} onClick={onNavigate}>{l.label}</Link></li>)}</ul>
        </motion.div>
        {item.promo && <PromoCard promo={item.promo} onNavigate={onNavigate} />}
      </div>
      {item.quick && <div className="mega-foot">{item.quick.map(q => <Link key={q.href} href={q.href} onClick={onNavigate}>{q.label}</Link>)}</div>}
    </div>
  )
}

function PromoCard({ promo, onNavigate }: { promo: NavPromo; onNavigate: () => void }) {
  return (
    <Link href={promo.cta.href} className="mega-promo" onClick={onNavigate}>
      <span className="mega-promo-eyebrow">{promo.eyebrow}</span>
      <strong>{promo.title}</strong>
      <p>{promo.copy}</p>
      <span className="mega-promo-cta">{promo.cta.label}<ArrowRight aria-hidden="true" /></span>
    </Link>
  )
}

// Full-screen sheet. `path` is the drill-down: [] = top level, [i] = a menu's groups, [i, j] = a group's links.
function MobileMenu({ pathname, isActive, onClose }: { pathname: string | null; isActive: (href: string) => boolean; onClose: () => void }) {
  const [path, setPath] = useState<number[]>([])
  const [dir, setDir] = useState(1)
  const closeRef = useRef<HTMLButtonElement>(null)

  const push = (i: number) => { setDir(1); setPath(p => [...p, i]) }
  const back = () => { setDir(-1); setPath(p => p.slice(0, -1)) }

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey) }
  }, [onClose])

  const item = path.length > 0 ? navItems[path[0]] : null
  const group: NavGroup | null = item && path.length > 1 ? item.groups?.[path[1]] ?? null : null
  const title = group?.label ?? item?.label

  // Same-page links (anchors on the current route) don't change the pathname, so close explicitly.
  const linkProps = (href: string) => ({ href, onClick: () => { if (href.split('#')[0] === pathname) onClose() } })

  return (
    <motion.div className="mnav" role="dialog" aria-modal="true" aria-label="Site menu"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
      <div className={`mnav-top ${title ? 'has-title' : ''}`}>
        {title && <>
          <button type="button" className="mnav-icon-btn" aria-label="Back" onClick={back}><ArrowLeft aria-hidden="true" /></button>
          <h2>{title}</h2>
        </>}
        <button ref={closeRef} type="button" className="mnav-icon-btn mnav-close" aria-label="Close menu" onClick={onClose}><X aria-hidden="true" /></button>
      </div>

      <div className="mnav-stage">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div key={path.join('-') || 'root'} className="mnav-layer" custom={dir}
            variants={{ enter: (d: number) => ({ x: `${d * 100}%`, opacity: 0.4 }), center: { x: 0, opacity: 1 }, exit: (d: number) => ({ x: `${d * -30}%`, opacity: 0 }) }}
            initial="enter" animate="center" exit="exit" transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}>

            {!item && <>
              <ol className="mnav-root">{navItems.map((n, i) => {
                const body = <><span className="mnav-num">{String(i + 1).padStart(2, '0')}</span><span className="mnav-big">{n.label}</span>{n.groups && <ChevronRight className="mnav-go" aria-hidden="true" />}</>
                const cls = `mnav-root-row ${isActive(n.href) ? 'is-current' : ''}`
                return <li key={n.href}>{n.groups
                  ? <button type="button" className={cls} onClick={() => push(i)}>{body}</button>
                  : <Link {...linkProps(n.href)} className={cls} aria-current={isActive(n.href) ? 'page' : undefined}>{body}</Link>}</li>
              })}</ol>
              <Link {...linkProps('/contact')} className="mnav-cta">Get in touch</Link>
            </>}

            {item && !group && <>
              <ul className="mnav-list">{item.groups?.map((g, j) => <li key={g.label}>{g.links.length
                ? <button type="button" className="mnav-row" onClick={() => push(j)}><span>{g.label}</span><ChevronRight className="mnav-go" aria-hidden="true" /></button>
                : <Link {...linkProps(g.href)} className="mnav-row"><span>{g.label}</span></Link>}</li>)}</ul>
              {item.quick && <div className="mnav-quick"><p>Quick links</p>{item.quick.map(q => <Link key={q.href} {...linkProps(q.href)}>{q.label}</Link>)}</div>}
            </>}

            {group && <ul className="mnav-list">
              {isPage(group.href) && <li><Link {...linkProps(group.href)} className="mnav-row mnav-row-all"><span>View {group.label}</span><ArrowRight className="mnav-go" aria-hidden="true" /></Link></li>}
              {group.links.map(l => <li key={l.label}><Link {...linkProps(l.href)} className="mnav-row mnav-leaf"><span>{l.label}</span></Link></li>)}
            </ul>}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
