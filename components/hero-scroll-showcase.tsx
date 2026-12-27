'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'

interface FloatingItem {
  src: string
  alt: string
  className: string
  floatY: number
  duration: number
  delay: number
  rotate?: number
}

interface QuoteStage {
  eyebrow: string
  title: string
  copy: string
  items: FloatingItem[]
}

const QUOTE_STAGES: QuoteStage[] = [
  {
    eyebrow: '01 / Commerce development',
    title: 'Shopify storefronts for D2C brands.',
    copy: 'We build Shopify stores, connect orders to your CRM, and build AI tools that answer questions from your catalogue.',
    items: [
      {
        src: '/images/hero/growth-arrow.png',
        alt: 'Growth arrow',
        className: 'hs-float hs-d2c-arrow',
        floatY: 8,
        duration: 5.4,
        delay: 0.2,
        rotate: -4,
      },
      {
        src: '/images/hero/sneaker-card.png',
        alt: 'D2C product card',
        className: 'hs-float hs-d2c-sneaker',
        floatY: 11,
        duration: 6.2,
        delay: 0,
        rotate: -3,
      },
      {
        src: '/images/hero/shopping-bag.png',
        alt: 'Shopping bag',
        className: 'hs-float hs-d2c-bag',
        floatY: 7,
        duration: 5.8,
        delay: 0.6,
        rotate: 2,
      },
      {
        src: '/images/hero/bullseye-icon.png',
        alt: 'Targeting icon',
        className: 'hs-float hs-d2c-bullseye',
        floatY: 10,
        duration: 5.1,
        delay: 0.4,
        rotate: 4,
      },
      {
        src: '/images/hero/shopping-cart.png',
        alt: '3D shopping cart',
        className: 'hs-float hs-d2c-cart',
        floatY: 9,
        duration: 6.5,
        delay: 0.8,
        rotate: -2,
      },
    ],
  },
  {
    eyebrow: '02 / CRM development',
    title: 'Remember the order. Know the customer.',
    copy: 'We connect your storefront, fulfilment and support tools so a D2C team can see what was bought, what shipped and what happens next.',
    items: [
      {
        src: '/images/hero/workflow-diagram.png',
        alt: 'Workflow automation diagram',
        className: 'hs-float hs-ai-workflow',
        floatY: 9,
        duration: 6.0,
        delay: 0.1,
        rotate: -2,
      },
      {
        src: '/images/hero/chatbot-mascot.png',
        alt: 'AI chatbot mascot',
        className: 'hs-float hs-ai-bot',
        floatY: 12,
        duration: 5.3,
        delay: 0.5,
        rotate: 3,
      },
      {
        src: '/images/hero/ai-response.png',
        alt: 'AI response card',
        className: 'hs-float hs-ai-response',
        floatY: 8,
        duration: 5.9,
        delay: 0.2,
        rotate: 2,
      },
      {
        src: '/images/hero/analytics-db.png',
        alt: 'Analytics dashboard and database',
        className: 'hs-float hs-ai-analytics',
        floatY: 10,
        duration: 6.4,
        delay: 0.7,
        rotate: -2,
      },
      {
        src: '/images/hero/ai-chip.png',
        alt: 'Glowing AI chip',
        className: 'hs-float hs-ai-chip',
        floatY: 7,
        duration: 5.5,
        delay: 0.3,
        rotate: 4,
      },
    ],
  },
  {
    eyebrow: '03 / Custom AI',
    title: 'Put your catalogue to work.',
    copy: 'We build AI tools for product questions, support triage and operations, grounded in your own data and handed to a person when the answer is uncertain.',
    items: [
      { src: '/images/hero/analytics-db.png', alt: 'Software engineering system', className: 'hs-float hs-custom-main', floatY: 0, duration: 0, delay: 0 },
      { src: '/images/hero/workflow-diagram.png', alt: 'Data workflow system', className: 'hs-float hs-custom-side', floatY: 0, duration: 0, delay: 0 },
    ],
  },
]

interface Dot {
  tx: number
  ty: number
  sx: number
  sy: number
  r: number
  sr: number
  color: string
  delay: number
}

function DottedWordmark({ progress }: { progress: ReturnType<typeof useSpring> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dotsRef = useRef<Dot[]>([])
  const sizeRef = useRef({ w: 0, h: 0 })
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: -9999, y: -9999, active: false })
  const latestProgressRef = useRef(0)

  useEffect(() => {
    const unsubscribe = progress.on('change', (v) => {
      latestProgressRef.current = v
    })
    return () => unsubscribe()
  }, [progress])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0

    const buildDots = () => {
      const cssW = Math.max(0, Math.round(window.innerWidth || 0))
      if (cssW < 20) return
      const cssH = Math.max(0, Math.round(window.innerHeight || 0))
      if (cssH < 20) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      sizeRef.current = { w: cssW, h: cssH }
      canvas.width = Math.round(cssW * dpr)
      canvas.height = Math.round(cssH * dpr)
      canvas.style.width = `${cssW}px`
      canvas.style.height = `${cssH}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Logo bounding box centered inside the full-screen canvas
      const logoW = Math.min(cssW * 0.98, 1350)
      const logoH = Math.min(Math.max(logoW * 0.36, 220), 420)
      const logoShift = cssW < 640 ? logoW * 0.06 : logoW * 0.14
      const logoOx = (cssW - logoW) * 0.5 + logoShift
      const logoOy = (cssH - logoH) * 0.48

      const off = document.createElement('canvas')
      off.width = Math.round(logoW)
      off.height = Math.round(logoH)
      const octx = off.getContext('2d')
      if (!octx) return

      const fontSize = Math.min(logoW * 0.23, logoH * 0.62)
      const wordX = logoW * 0.08
      const wordY = logoH * 0.64

      octx.fillStyle = '#000'
      octx.font = `800 ${fontSize}px "Bricolage Grotesque", "Geist", system-ui, sans-serif`
      octx.textBaseline = 'alphabetic'
      octx.textAlign = 'left'
      octx.fillText('arcvel', wordX, wordY)

      const img = octx.getImageData(0, 0, off.width, off.height).data

      const spacing = Math.max(7, Math.min(13, Math.round(logoW / 96)))
      const rowH = spacing * 0.866
      const dotR = spacing * 0.22

      const nextDots: Dot[] = []
      const palette = ['#F8F8F9']

      for (let row = 0, y = spacing; y < logoH - spacing; row++, y += rowH) {
        const offsetX = row % 2 === 0 ? 0 : spacing * 0.5
        for (let x = spacing + offsetX; x < logoW - spacing; x += spacing) {
          const px = Math.round(x)
          const py = Math.round(y)
          if (px < 0 || py < 0 || px >= off.width || py >= off.height) continue
          const alpha = img[(py * off.width + px) * 4 + 3]
          if (alpha > 120) {
            const hash = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453
            const rand = hash - Math.floor(hash)
            const hash2 = Math.sin(px * 93.989 + py * 47.123) * 29834.1234
            const rand2 = hash2 - Math.floor(hash2)
            const color = palette[Math.floor(rand * palette.length)]
            // Variable start sizes: small, medium, and big dots across the full screen
            const sizeTier = (rand * 3) | 0
            const sr = dotR * (sizeTier === 0 ? 0.6 : sizeTier === 1 ? 1.15 : 1.9)
            // Start scattered across and beyond the ENTIRE full screen viewport
            const sx = (rand * 1.24 - 0.12) * cssW
            const sy = (rand2 * 1.24 - 0.12) * cssH
            nextDots.push({
              tx: logoOx + x,
              ty: logoOy + y,
              sx,
              sy,
              r: dotR,
              sr,
              color,
              delay: rand2 * 0.16,
            })
          }
        }
      }

      dotsRef.current = nextDots
    }

    const drawCurveAndDot = (t: number, w: number, h: number) => {
      if (t <= 0.02) return
      const logoW = Math.min(w * 0.98, 1350)
      const logoH = Math.min(Math.max(logoW * 0.36, 220), 420)
      const logoShift = w < 640 ? logoW * 0.06 : logoW * 0.14
      const logoOx = (w - logoW) * 0.5 + logoShift
      const logoOy = (h - logoH) * 0.48

      const scaleX = (logoW * 0.86) / 362
      const scaleY = (logoH * 0.72) / 140
      const ox = logoOx + logoW * 0.07
      const oy = logoOy + logoH * 0.18

      const x0 = ox + 18 * scaleX
      const y0 = oy + 124 * scaleY
      const cx = ox + 256 * scaleX
      const cy = oy + 126 * scaleY
      const x1 = ox + 306 * scaleX
      const y1 = oy + 54 * scaleY

      const curveT = Math.min(1, Math.max(0, (t - 0.18) / 0.6))
      if (curveT > 0) {
        const steps = 48
        const maxStep = Math.floor(steps * curveT)
        ctx.save()
        ctx.beginPath()
        for (let i = 0; i <= maxStep; i++) {
          const u = i / steps
          const mu = 1 - u
          const px = mu * mu * x0 + 2 * mu * u * cx + u * u * x1
          const py = mu * mu * y0 + 2 * mu * u * cy + u * u * y1
          if (i === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.strokeStyle = '#F8F8F9'
        ctx.lineWidth = Math.max(4, Math.min(8, logoW * 0.006))
        ctx.lineCap = 'round'
        ctx.stroke()
        ctx.restore()
      }

      const dotT = Math.min(1, Math.max(0, (t - 0.62) / 0.35))
      if (dotT > 0) {
        const eased = 1 - Math.pow(1 - dotT, 3)
        const bigR = Math.max(11, Math.min(24, logoW * 0.019)) * eased
        ctx.save()
        ctx.beginPath()
        ctx.arc(x1, y1, bigR, 0, Math.PI * 2)
        ctx.fillStyle = '#F8F8F9'
        ctx.fill()
        ctx.restore()
      }
    }

    const render = () => {
      const { w, h } = sizeRef.current
      ctx.clearRect(0, 0, w, h)

      const raw = latestProgressRef.current
      const reveal = Math.min(1, Math.max(0, (raw - 0.52) / 0.31))
      const scatterProgress = Math.min(1, Math.max(0, (raw - 0.77) / 0.07))
      const logoProgress = Math.min(1, Math.max(0, (raw - 0.84) / 0.06))
      const mouse = mouseRef.current

      const dots = dotsRef.current
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        const local = Math.min(1, Math.max(0, (reveal - d.delay) / 0.8))
        // Smoothstep easing so dots stay distributed across the full screen longer
        const eased = local * local * (3 - 2 * local)

        // The globe particles become the logo particles. They begin on a rotating
        // sphere, then collect into the exact dotted arcvel wordmark positions.
        const globeRadius = Math.min(w, h) * 0.42
        const globeAngle = (i * 2.399963 + raw * Math.PI * 1.8)
        const globeY = ((i % 29) / 28) * 2 - 1
        const globeRing = Math.sqrt(Math.max(0, 1 - globeY * globeY))
        const globeDepth = Math.sin(globeAngle)
        const globeX = w / 2 + Math.cos(globeAngle) * globeRadius * globeRing
        const globeScreenY = h / 2 + globeY * globeRadius
        const globeVisible = Math.max(0.35, (globeDepth + 1) / 2)
        const scatterEase = scatterProgress * scatterProgress * (3 - 2 * scatterProgress)
        const logoEase = logoProgress * logoProgress * (3 - 2 * logoProgress)
        const hash = Math.sin(i * 91.731 + 17.21) * 43758.5453
        const hash2 = Math.sin(i * 47.123 + 9.17) * 29834.1234
        const scatterX = (hash - Math.floor(hash)) * w
        const scatterY = (hash2 - Math.floor(hash2)) * h
        const scatteredX = globeX + (scatterX - globeX) * scatterEase
        const scatteredY = globeScreenY + (scatterY - globeScreenY) * scatterEase
        let x = scatteredX + (d.tx - scatteredX) * logoEase
        let y = scatteredY + (d.ty - scatteredY) * logoEase
        const curR = d.r * (1.45 - scatterEase * 0.45 + logoEase * 0.25) * (logoEase < 0.98 ? globeVisible : 1)

        if (mouse.active && local > 0.7) {
          const dx = x - mouse.x
          const dy = y - mouse.y
          const dist = Math.hypot(dx, dy)
          const radius = 84
          if (dist < radius && dist > 0.1) {
            const push = (1 - dist / radius) * 18
            x += (dx / dist) * push
            y += (dy / dist) * push
          }
        }

        // Keep all dots crisp & fully visible across the entire screen like PurplePie
        ctx.globalAlpha = 1
        ctx.fillStyle = d.color
        ctx.beginPath()
        ctx.arc(x, y, curR, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1
      drawCurveAndDot(logoProgress, w, h)

      rafId = requestAnimationFrame(render)
    }

    buildDots()
    document.fonts?.ready?.then(() => buildDots())

    const onResize = () => buildDots()
    window.addEventListener('resize', onResize)
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div
      className="hs-logo-wrap"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
      }}
      onMouseLeave={() => {
        mouseRef.current.active = false
      }}
    >
      <canvas ref={canvasRef} className="hs-logo-canvas" aria-label="arcvel dotted logo animation" />
    </div>
  )
}

function ConnectedWorld({ progress }: { progress: ReturnType<typeof useSpring> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const latest = useRef(0)

  useEffect(() => {
    const unsubscribe = progress.on('change', (value) => { latest.current = value })
    return () => unsubscribe()
  }, [progress])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    let raf = 0
    const points = Array.from({ length: 520 }, (_, i) => {
      const a = (i * 2.399963) % (Math.PI * 2)
      const y = 1 - 2 * ((i + 0.5) / 520)
      return { a, y, seed: Math.sin(i * 12.7) * 0.5 + 0.5 }
    })
    const render = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }
      ctx.clearRect(0, 0, w, h)
      const raw = latest.current
      const local = Math.min(1, Math.max(0, (raw - 0.62) / 0.18))
      const fade = Math.min(1, local * 5, (1 - Math.max(0, local - 0.72) / 0.28) * 2)
      const radius = Math.min(w, h) * (0.16 + local * 0.62)
      const cx = w / 2
      const cy = h / 2
      const rotation = local * Math.PI * 1.6

      const glow = ctx.createRadialGradient(cx, cy, radius * .35, cx, cy, radius * 1.12)
      glow.addColorStop(0, `rgba(248,248,249,${fade * .08})`)
      glow.addColorStop(.72, `rgba(248,248,249,${fade * .03})`)
      glow.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = glow
      ctx.beginPath(); ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2); ctx.fill()

      ctx.strokeStyle = `rgba(248,248,249,${fade * .16})`
      ctx.lineWidth = 1
      for (let latitude = -60; latitude <= 60; latitude += 30) {
        const lat = latitude * Math.PI / 180
        const ry = radius * Math.cos(lat)
        const y = cy + radius * Math.sin(lat)
        ctx.beginPath(); ctx.ellipse(cx, y, radius * .98, Math.max(1, ry * .18), 0, 0, Math.PI * 2); ctx.stroke()
      }
      for (let longitude = 0; longitude < 180; longitude += 30) {
        const angle = (longitude * Math.PI / 180) + rotation
        ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(Math.cos(angle)) * radius, radius, 0, 0, Math.PI * 2); ctx.stroke()
      }
      for (const point of points) {
        const ring = Math.sqrt(Math.max(0, 1 - point.y * point.y))
        const angle = point.a + rotation + point.seed * 0.12
        const x = cx + Math.cos(angle) * radius * ring
        const z = Math.sin(angle) * radius * ring
        const y = cy + point.y * radius
        const visible = z > -radius * 0.25
        if (!visible) continue
        ctx.globalAlpha = fade * (0.25 + 0.7 * ((z / radius + 1) / 2))
        ctx.fillStyle = '#F8F8F9'
        ctx.beginPath(); ctx.arc(x, y, Math.max(1.2, radius * 0.008), 0, Math.PI * 2); ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={canvasRef} className="hs-world-canvas" aria-hidden="true" />
}

function ShutterPane({ progress, index, phaseStart }: { progress: ReturnType<typeof useSpring>; index: number; phaseStart: number }) {
  const start = phaseStart + index * 0.018
  // Every curtain travels in the same direction: below the viewport -> up and out.
  const pane = useTransform(progress, [start, start + 0.14, start + 0.24], ['100%', '0%', '-100%'])
  return <motion.span style={{ y: pane }} />
}

function ShutterReveal({ progress, phaseStart }: { progress: ReturnType<typeof useSpring>; phaseStart: number }) {
  return (
    <div className="hs-shutter" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => <ShutterPane key={index} progress={progress} index={index} phaseStart={phaseStart} />)}
    </div>
  )
}

export function HeroScrollShowcase() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  })

  // Stage 1: D2C Brands Tech Consultant — long comfortable hold [0..0.20], fades out
  const q1Opacity = useTransform(smooth, [0, 0.09, 0.20], [1, 1, 0])
  const q1Y = useTransform(smooth, [0, 0.09, 0.20], [0, 0, -40])
  const q1Scale = useTransform(smooth, [0, 0.09, 0.20], [1, 1, 0.96])
  const q1Pointer = useTransform(q1Opacity, (v) => (v > 0.2 ? 'auto' : 'none'))

  // Stage 2: AI/Automation Consultant — fades in [0.11..0.20], hold [0.20..0.34], fades out [0.34..0.43]
  const q2Opacity = useTransform(smooth, [0.11, 0.20, 0.34, 0.43], [0, 1, 1, 0])
  const q2Y = useTransform(smooth, [0.11, 0.20, 0.34, 0.43], [44, 0, 0, -36])
  const q2Scale = useTransform(smooth, [0.11, 0.20, 0.34, 0.43], [0.96, 1, 1, 0.96])
  const q2Pointer = useTransform(q2Opacity, (v) => (v > 0.2 ? 'auto' : 'none'))

  // Stage 3: Dotted arcvel logo reveal [0.79..0.90], then held [0.90..1]
  const q3Opacity = useTransform(smooth, [0.34, 0.45, 0.58, 0.65], [0, 1, 1, 0])
  const q3Y = useTransform(smooth, [0.34, 0.45, 0.58, 0.65], [44, 0, 0, -36])
  const q3Scale = useTransform(smooth, [0.34, 0.45, 0.58, 0.65], [0.96, 1, 1, 0.96])
  const logoStageStart = 0.60
  const worldOpacity = useTransform(smooth, [logoStageStart, 0.65, 0.83, 0.895], [0, 1, 1, 0])
  useMotionValueEvent(smooth, 'change', (progress) => {
    const hero = containerRef.current
    const pastBanners = progress >= logoStageStart
    if (hero && hero.hasAttribute('data-past-banners') !== pastBanners) {
      hero.toggleAttribute('data-past-banners', pastBanners)
    }
  })

  const stage3Opacity = useTransform(smooth, [0.79, 0.885, 1], [0, 1, 1])
  const stage3Y = useTransform(smooth, [0.79, 0.885], [28, 0])
  const stage3Pointer = useTransform(stage3Opacity, (v) => (v > 0.2 ? 'auto' : 'none'))

  const hintOpacity = useTransform(smooth, [0, 0.08], [1, 0])

  // Hold the completed logo on screen for 1 second once the dots finish creating it
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const LOGO_DONE_PROGRESS = 0.9
    const HOLD_DURATION_MS = 1000

    let holding = false
    let hasHeld = smooth.get() >= LOGO_DONE_PROGRESS
    let prevProgress = smooth.get()
    let holdTimer: number | null = null
    let lastTouchY = 0

    const clearHold = () => {
      holding = false
      if (holdTimer !== null) {
        window.clearTimeout(holdTimer)
        holdTimer = null
      }
    }

    const onWheel = (e: WheelEvent) => {
      if (!holding) return
      if (e.deltaY > 0) {
        e.preventDefault()
      } else if (e.deltaY < 0) {
        clearHold()
      }
    }

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        lastTouchY = e.touches[0].clientY
      }
    }

    const onTouchMove = (e: TouchEvent) => {
      if (!holding || e.touches.length === 0) return
      const currentY = e.touches[0].clientY
      const delta = lastTouchY - currentY
      lastTouchY = currentY
      if (delta > 0) {
        e.preventDefault()
      } else if (delta < -4) {
        clearHold()
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (!holding) return
      if (
        e.key === 'ArrowDown' ||
        e.key === 'PageDown' ||
        e.key === 'End' ||
        (e.key === ' ' && !e.shiftKey)
      ) {
        e.preventDefault()
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'Home') {
        clearHold()
      }
    }

    const unsubscribe = smooth.on('change', (v) => {
      if (v < 0.84) {
        hasHeld = false
        clearHold()
      } else if (
        !hasHeld &&
        !holding &&
        prevProgress < LOGO_DONE_PROGRESS &&
        v >= LOGO_DONE_PROGRESS &&
        scrollYProgress.get() < 0.995
      ) {
        hasHeld = true
        holding = true
        holdTimer = window.setTimeout(() => {
          holding = false
          holdTimer = null
        }, HOLD_DURATION_MS)
      }
      prevProgress = v
    })

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('keydown', onKeyDown)

    return () => {
      unsubscribe()
      clearHold()
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [smooth, scrollYProgress])

  return (
    <section ref={containerRef} className="hs-scroll" aria-label="arcvel hero showcase">
      <div
        className="hs-sticky"
      >
        <ShutterReveal progress={smooth} phaseStart={0.08} />
        <ShutterReveal progress={smooth} phaseStart={0.34} />

        {/* Stage 1: D2C Brands Tech Consultant */}
        <motion.div
          className="hs-stage hs-banner hs-banner-d2c shell"
          style={{ opacity: q1Opacity, y: q1Y, scale: q1Scale, pointerEvents: q1Pointer }}
        >
          <div className="hs-banner-copy">
            <p className="hs-eyebrow">{QUOTE_STAGES[0].eyebrow}</p>
            <h1 className="hs-title">{QUOTE_STAGES[0].title}</h1>
            <p className="hs-sub">{QUOTE_STAGES[0].copy}</p>
            <div className="hs-actions">
              <Link href="/contact" className="hv-btn hv-btn-primary">Start a project</Link>
              <Link href="/work" className="hv-btn hv-btn-ghost">See our work</Link>
            </div>
          </div>
          <figure className="hs-banner-art hs-service-preview">
            <img src="/images/hero/responsive-d2c-storefront.webp" alt="Desktop product catalogue beside a mobile product page with size and colour options" fetchPriority="high" />
            <figcaption>Illustrative storefront · Desktop and mobile</figcaption>
          </figure>
        </motion.div>

        <motion.div className="hs-world" style={{ opacity: worldOpacity }} aria-hidden="true">
          <ConnectedWorld progress={smooth} />
        </motion.div>

        {/* Stage 2: AI & Automation Consultant */}
        <motion.div
          className="hs-stage hs-banner hs-banner-ai shell"
          style={{ opacity: q2Opacity, y: q2Y, scale: q2Scale, pointerEvents: q2Pointer }}
        >
          <div className="hs-banner-copy">
            <p className="hs-eyebrow">{QUOTE_STAGES[1].eyebrow}</p>
            <h2 className="hs-title">{QUOTE_STAGES[1].title}</h2>
            <p className="hs-sub">{QUOTE_STAGES[1].copy}</p>
          </div>
          <figure className="hs-banner-art hs-service-preview">
            <img src="/images/hero/connected-customer-record.webp" alt="Order details, a support conversation, and a shipping update connected to one customer record" />
            <figcaption>Illustrative CRM workflow · Orders, support and shipping</figcaption>
          </figure>
        </motion.div>

        <motion.div className="hs-stage hs-banner hs-banner-custom shell" style={{ opacity: q3Opacity, y: q3Y, scale: q3Scale, pointerEvents: 'none' }}>
          <div className="hs-banner-copy">
            <p className="hs-eyebrow">{QUOTE_STAGES[2].eyebrow}</p>
            <h2 className="hs-title">{QUOTE_STAGES[2].title}</h2>
            <p className="hs-sub">{QUOTE_STAGES[2].copy}</p>
          </div>
          <figure className="hs-banner-art hs-service-preview">
            <img src="/images/sol-ai-catalogue.webp" alt="" />
            <figcaption>Illustrative AI use case · Product catalogue questions</figcaption>
          </figure>
        </motion.div>

        {/* Stage 3: Dotted arcvel logo with blue dot-arrow */}
        <motion.div
          className="hs-stage hs-stage-logo shell"
          style={{ opacity: stage3Opacity, y: stage3Y, pointerEvents: stage3Pointer }}
        >
          <DottedWordmark progress={smooth} />
          <p className="hs-logo-caption">Shopify storefronts &middot; CRM &middot; Custom AI</p>
        </motion.div>

        {/* Bottom scroll indicator */}
        <motion.div className="hs-hint" style={{ opacity: hintOpacity }} aria-hidden="true">
          <span>Scroll to explore</span>
          <span className="hs-hint-line" />
        </motion.div>
      </div>
    </section>
  )
}
