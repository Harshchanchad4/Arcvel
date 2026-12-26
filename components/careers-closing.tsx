'use client'

import Link from 'next/link'
import { motion } from 'motion/react'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const reassurances: [string, string][] = [
  ['Read by an engineer', 'Every application is reviewed by someone who does the work—not a keyword filter.'],
  ['A reply either way', 'You hear back from us, usually within a week, whether or not there’s a fit.'],
  ['No trick puzzles', 'Our interviews are practical conversations about the work you’d actually do here.'],
]

/** Closing call-to-action band shared by the careers pages. */
export function CareersClosing({ title, copy, applyHref = '/careers/apply', applyLabel = 'Apply now', showRolesLink = true }: { title: string; copy: string; applyHref?: string; applyLabel?: string; showRolesLink?: boolean }) {
  return (
    <section className="careers-closing">
      <div className="shell">
        <motion.div
          className="careers-closing-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div>
            <h2>{title}</h2>
            <p className="careers-closing-copy">{copy}</p>
            <div className="careers-hero-actions">
              {applyHref.startsWith('#')
                // A plain <a>: next/link ignores a click on a same-page hash it has already navigated to.
                ? <a href={applyHref} className="button-primary inline-flex min-h-12 items-center gap-2 rounded-sm px-6 py-3">{applyLabel}</a>
                : <Link href={applyHref} className="button-primary inline-flex min-h-12 items-center gap-2 rounded-sm px-6 py-3">{applyLabel}</Link>}
              {showRolesLink && <Link href="/careers#open-roles" className="careers-ghost-link">See open roles</Link>}
            </div>
          </div>
          <ul className="careers-closing-points">
            {reassurances.map(([title, copy], i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 + i * 0.06, ease: EASE }}
              >
                <div><h3>{title}</h3><p>{copy}</p></div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
