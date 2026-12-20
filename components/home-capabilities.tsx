'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { serviceImages } from '@/lib/images'

export type HomeCapability = {
  name: string
  title: string
  copy: string
  examples: string[]
  href: string
  cta: string
}

export function HomeCapabilities({ items }: { items: HomeCapability[] }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.35,
  })

  // Total slides = capability cards + 1 final "There's more to discover." slide
  const totalSlides = items.length + 1
  const endPct = -((totalSlides - 1) / totalSlides) * 100
  const x = useTransform(smooth, [0, 1], ['0%', `${endPct}%`])
  const titleOpacity = useTransform(smooth, [0.72, 0.88], [1, 0])

  useEffect(() => {
    const unsubscribe = smooth.on('change', (v) => {
      const idx = Math.min(items.length - 1, Math.max(0, Math.floor(v * totalSlides)))
      setActiveIdx(idx)
    })
    return () => unsubscribe()
  }, [smooth, items.length, totalSlides])

  const activeItem = items[activeIdx] ?? items[0]
  const activeBg = serviceImages[activeItem.href]

  return (
    <div
      ref={sectionRef}
      className="pproj-scroll"
      style={{ height: `${totalSlides * 68 + 60}vh` }}
    >
      <div className="pproj-sticky">
        {/* Blurred full-bleed background crossfading to the active capability image */}
        <div className="pproj-bg-wrap" aria-hidden="true">
          {items.map((item, i) => {
            const img = serviceImages[item.href]
            if (!img) return null
            return (
              <div
                key={item.name}
                className={`pproj-bg-layer ${i === activeIdx ? 'is-active' : ''}`}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="100vw"
                  className="pproj-bg-img"
                />
              </div>
            )
          })}
          <div className="pproj-bg-scrim" />
        </div>

        {/* Pinned editorial heading */}
        <motion.div className="pproj-head shell" style={{ opacity: titleOpacity }}>
          <h2>Everything your brand runs on</h2>
          {activeBg && <span className="pproj-active-label">{activeItem.name}</span>}
        </motion.div>

        {/* Horizontal staggered browser-framed card track */}
        <div className="pproj-viewport">
          <motion.div className="pproj-track" style={{ x }}>
            {items.map((item, index) => {
              const image = serviceImages[item.href]
              const isHigh = index % 2 === 1
              return (
                <div
                  key={item.name}
                  className={`pproj-slide ${isHigh ? 'is-high' : 'is-low'}`}
                >
                  <Link href={item.href} className="pproj-browser">
                    <div className="pproj-chrome" aria-hidden="true">
                      <span className="pproj-dot" />
                      <span className="pproj-dot" />
                      <span className="pproj-dot" />
                    </div>
                    <div className="pproj-screen">
                      {image && (
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 900px) 84vw, 640px"
                          className="pproj-screen-img"
                        />
                      )}
                      <div className="pproj-screen-fade" />
                    </div>
                    <div className="pproj-overlay">
                      <span className="pproj-num">{String(index + 1).padStart(2, '0')}</span>
                      <h3 className="pproj-name">{item.name}</h3>
                      <p className="pproj-title">{item.title}</p>
                    </div>
                  </Link>
                </div>
              )
            })}

            {/* Final closing slide matching Praella's "There's more to discover." */}
            <div className="pproj-slide pproj-slide-end">
              <div className="pproj-end">
                <h3>There&apos;s more to discover.</h3>
                <Link href="/services" className="pproj-end-cta">
                  <span>View All Services</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
