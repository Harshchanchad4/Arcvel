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
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [maxShift, setMaxShift] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.35,
  })

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return
      // Exact pixel shift so the 100vw closing slide stops DEAD CENTER on screen
      const shift = Math.max(0, trackRef.current.scrollWidth - window.innerWidth)
      setMaxShift(shift)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [items.length])

  // Total slides = capability cards + 1 final "There's more to discover." slide
  const totalSlides = items.length + 1
  // Finish horizontal slide by 0.80 so the slide is DEAD CENTER before the button expands
  const x = useTransform(smooth, [0, 0.80], [0, -maxShift])
  const titleOpacity = useTransform(smooth, [0.62, 0.76], [1, 0])

  // Fade out button text completely BEFORE expansion starts so it never blurs/stretches
  const btnTextOpacity = useTransform(smooth, [0.80, 0.835], [1, 0])
  const endHeadingOpacity = useTransform(smooth, [0.80, 0.84], [1, 0])
  // Expand the ACTUAL "View All Services" button itself to cover the entire viewport
  const btnScale = useTransform(smooth, [0.84, 0.99], [1, 36])

  useEffect(() => {
    const unsubscribe = smooth.on('change', () => {
      if (!trackRef.current) return
      const centerX = window.innerWidth * 0.5
      const slides = trackRef.current.querySelectorAll<HTMLElement>('.pproj-slide:not(.pproj-slide-end)')
      let bestIdx = 0
      let bestDist = Infinity
      slides.forEach((el, i) => {
        const rect = el.getBoundingClientRect()
        const mid = rect.left + rect.width * 0.5
        const dist = Math.abs(mid - centerX)
        if (dist < bestDist) {
          bestDist = dist
          bestIdx = i
        }
      })
      setActiveIdx(bestIdx)
    })
    return () => unsubscribe()
  }, [smooth])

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
          <h2>What does your team need to solve?</h2>
          {activeBg && <span className="pproj-active-label">{activeItem.name}</span>}
        </motion.div>

        {/* Horizontal staggered browser-framed card track */}
        <div className="pproj-viewport">
          <motion.div ref={trackRef} className="pproj-track" style={{ x }}>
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
                <motion.h3 style={{ opacity: endHeadingOpacity }}>
                  Explore our engineering services.
                </motion.h3>
                <motion.div
                  className="pproj-end-cta-wrap"
                  style={{ scale: btnScale }}
                >
                  <Link href="/services" className="pproj-end-cta">
                    <motion.span className="pproj-end-cta-inner" style={{ opacity: btnTextOpacity }}>
                      <span>View All Services</span>
                      <ArrowRight aria-hidden="true" />
                    </motion.span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
