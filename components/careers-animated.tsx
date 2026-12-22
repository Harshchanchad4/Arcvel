'use client'

import { motion } from 'motion/react'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export type CareerStatItem = {
  label: string
  value: string | number
}

/** Staggered entrance for the /careers hero stats strip. */
export function CareersStats({ stats }: { stats: CareerStatItem[] }) {
  return (
    <dl className="careers-stats">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
        >
          <dt>{stat.label}</dt>
          <dd>{stat.value}</dd>
        </motion.div>
      ))}
    </dl>
  )
}

/** Staggered scroll-reveal for the Life at Arcvel values list. */
export function CareersLifeList({ values }: { values: readonly (readonly [string, string])[] }) {
  return (
    <ol className="life-list">
      {values.map(([title, copy], i) => (
        <motion.li
          className="life-item"
          key={title}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: i * 0.07, ease: EASE }}
        >
          <div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  )
}
