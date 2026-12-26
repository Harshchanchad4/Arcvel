'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { TechMarquee } from '@/components/tech-marquee'

const PILLARS = [
  {
    title: 'Customer obsession',
    copy: 'Every architecture decision and line of code starts with your shopper and your team.',
  },
  {
    title: 'Outcome focused',
    copy: 'We measure work by the revenue, retention, and speed it moves — not features shipped.',
  },
  {
    title: 'AI driven',
    copy: 'Automation and agents accelerate routine work while senior engineers solve the hard problems.',
  },
  {
    title: 'Trust & Transparency',
    copy: 'Clear communication, visible progress, and honest tradeoffs keep every decision understandable from day one.',
  },
]

export function CompanyPillars() {
  const sectionRef = useRef<HTMLElement>(null)
  const [hovered, setHovered] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.35,
  })

  // Dark "Our company pillars" panel slides smoothly LEFT to reveal the light TechMarquee section
  const panelX = useTransform(smooth, [0.18, 0.88], ['0%', '-100%'])

  return (
    <section ref={sectionRef} className="pwipe-scroll" id="pillars" aria-labelledby="pillars-title">
      <div className="pwipe-sticky">
        {/* Underlying light layer: "Built with the tools your team already trusts" */}
        <div className="pwipe-under">
          <TechMarquee />
        </div>

        {/* Sliding dark foreground layer: "Our company pillars" */}
        <motion.div className="pwipe-over" style={{ x: panelX }}>
          <div className="shell pwipe-grid">
            <div className="pwipe-left">
              <p className="pwipe-eyebrow">/ Our company pillars</p>
              <h2 id="pillars-title" className="pwipe-title">
                Partners at every step of the journey.
              </h2>
              <p className="pwipe-copy">
                Four core principles that guide every storefront, AI agent, and engineering pod we build.
              </p>
            </div>

            <ul className="pwipe-list">
              {PILLARS.map((pillar, i) => (
                <li
                  key={pillar.title}
                  className={`pwipe-row ${hovered === i ? 'is-active' : ''}`}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="pwipe-row-head">
                    <ArrowRight className="pwipe-arrow" aria-hidden="true" />
                    <span>{pillar.title}</span>
                  </div>
                  <p className="pwipe-row-copy">{pillar.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
