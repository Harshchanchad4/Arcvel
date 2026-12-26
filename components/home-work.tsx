'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const SERVICE_TAGS = ['D2C Storefronts', 'AI & Automation', 'Platforms', 'Embedded Pods']

const CASES = [
  {
    brand: 'D2C Apparel',
    badge: 'Shopify',
    badgeLabel: 'Apparel storefront',
    headlineStart: 'A Shopify storefront',
    headlineRest: 'built around fit and mobile shopping',
    summary: 'A custom theme with size guides, colour swatches, and merchandising sections the team can edit.',
    tags: ['D2C Storefronts', 'Performance'],
    industry: 'D2C & E-commerce',
    image: '/images/work-apparel-banner.jpg',
    href: '/work/shopify-store-clothing-brand',
    linkLabel: 'Read case study',
  },
  {
    brand: 'AI Operations',
    badge: 'AI agents',
    badgeLabel: 'Operations workflows',
    headlineStart: 'Routine work automated',
    headlineRest: 'with human review for exceptions',
    summary: 'Agents handle document intake, triage, and data entry, then pass higher-risk decisions to a person.',
    tags: ['AI & Automation', 'Human review'],
    industry: 'Operations',
    image: '/images/work-ai-operations-platform.webp',
    href: '/work/ai-operations-platform',
    linkLabel: 'Read case study',
  },
  {
    brand: 'Retail Operations',
    badge: 'Inventory sync',
    badgeLabel: 'Retail integration',
    headlineStart: 'Shared stock and order data',
    headlineRest: 'across the store, ERP, and POS',
    summary: 'Near real-time sync, alerts for failed updates, and reconciliation reports.',
    tags: ['Platforms', 'APIs & Integrations'],
    industry: 'Retail',
    image: '/images/work-retail-ops-banner.webp',
    href: '/work/retail-operations-integration',
    linkLabel: 'Read case study',
  },
  {
    brand: 'Embedded Engineering',
    badge: 'Senior engineers',
    badgeLabel: 'Embedded teams',
    headlineStart: 'Senior engineers',
    headlineRest: 'who work in your team’s tools and hours',
    summary: 'Add a specialist or a small engineering team to work alongside your product team.',
    tags: ['Embedded Pods', 'React · Node · Python'],
    industry: 'SaaS & Product Teams',
    image: '/images/sol-software-commerce-banner.webp',
    href: '/recruitment',
    linkLabel: 'Explore embedded teams',
  },
]

export function HomeWork() {
  const [active, setActive] = useState(0)
  const [dir, setDir] = useState<1 | -1>(1)
  const total = CASES.length

  const prev = () => {
    setDir(-1)
    setActive((i) => (i - 1 + total) % total)
  }
  const next = () => {
    setDir(1)
    setActive((i) => (i + 1) % total)
  }
  const goTo = (idx: number) => {
    if (idx === active) return
    setDir(idx > active ? 1 : -1)
    setActive(idx)
  }

  const prevIdx = (active - 1 + total) % total
  const nextIdx = (active + 1) % total
  const visible = [
    { idx: prevIdx, role: 'prev' as const },
    { idx: active, role: 'center' as const },
    { idx: nextIdx, role: 'next' as const },
  ]

  return (
    <section className="cbcar-section" aria-labelledby="experience-heading">
      <div className="shell">
        <div className="cbcar-head">
          <div>
            <h2 id="experience-heading" className="cbcar-title">
              Experience that travels.
            </h2>
            <p className="cbcar-services-label">Services</p>
            <div className="cbcar-filter-row">
              {SERVICE_TAGS.map((tag, i) => (
                <button
                  key={tag}
                  type="button"
                  className={`cbcar-filter-pill ${active === i ? 'is-active' : ''}`}
                  onClick={() => goTo(i)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          <Link href="/work" className="cbcar-all-btn">
            View All Case Studies
          </Link>
        </div>
      </div>

      <div className="cbcar-stage">
        <button
          type="button"
          className="cbcar-nav cbcar-prev"
          onClick={prev}
          aria-label="Previous project"
        >
          <ChevronLeft aria-hidden="true" />
        </button>

        <div className="cbcar-track">
          {visible.map(({ idx, role }) => {
            const item = CASES[idx]
            const isCenter = role === 'center'
            return (
              <motion.article
                key={`${active}-${role}`}
                initial={{ opacity: isCenter ? 0.45 : 0.18, x: dir * 64 }}
                animate={{ opacity: isCenter ? 1 : 0.38, x: 0 }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className={`cbcar-slide is-${role}`}
              >
                <div className="cbcar-card">
                  <Image
                    src={item.image}
                    alt={item.brand}
                    fill
                    sizes="(max-width: 900px) 92vw, 680px"
                    className="cbcar-img"
                  />
                  <div className="cbcar-card-scrim" />

                  <span className="cbcar-brand">{item.brand}</span>

                  <div className="cbcar-metric-badge">
                    <strong>{item.badge}</strong>
                    <span>{item.badgeLabel}</span>
                  </div>

                  <div className="cbcar-card-tags">
                    {item.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>

                <div className="cbcar-meta">
                  <p className="cbcar-meta-brand">{item.brand}</p>
                  <h3 className="cbcar-meta-title">
                    <span className="cbcar-highlight">{item.headlineStart}</span>{' '}
                    {item.headlineRest}
                  </h3>
                  <p className="cbcar-meta-copy">{item.summary}</p>
                  <div className="cbcar-meta-foot">
                    <span className="cbcar-industry">
                      Industries: <strong>{item.industry}</strong>
                    </span>
                    <Link href={item.href} className="cbcar-view-link">
                      {item.linkLabel}
                    </Link>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        <button
          type="button"
          className="cbcar-nav cbcar-next"
          onClick={next}
          aria-label="Next project"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
