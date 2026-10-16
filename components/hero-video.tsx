'use client'
import { useEffect, useRef, useState } from 'react'

// Background video for the home hero. A poster <picture> paints first (it is the
// LCP image); the video only starts loading after hydration, and never for
// visitors who ask for reduced motion. `media` on <source> picks the portrait cut
// on phones and the landscape cut everywhere else.
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    video.load()
    video.play().catch(() => {}) // autoplay can be refused (e.g. low-power mode); the poster stays
  }, [])

  return (
    <div className="hv-media" aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet="/images/hero-poster-mobile-3.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element -- art-directed poster needs <picture> */}
        <img src="/images/hero-poster-desktop-2.webp" alt="" fetchPriority="high" decoding="async" />
      </picture>
      <video ref={ref} muted loop playsInline preload="none" data-playing={playing ? '' : undefined} onPlaying={() => setPlaying(true)}>
        <source media="(max-width: 767px)" src="/videos/hero-mobile-3.mp4" type="video/mp4" />
        <source src="/videos/hero-desktop-2.mp4" type="video/mp4" />
      </video>
    </div>
  )
}
