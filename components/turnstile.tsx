'use client'
import Script from 'next/script'
import { useEffect, useRef, useState, type RefObject } from 'react'

// Cloudflare Turnstile widget for the public forms. Rendered explicitly so each
// form keeps its widget id and can reset it: tokens are single-use, so a form
// that stays on the page after a failed submit needs a fresh one to retry.
//
// The widget adds a hidden `cf-turnstile-response` input inside its container,
// so a FormData built from the surrounding form already carries the token.
// Reads NEXT_PUBLIC_TURNSTILE_SITE_KEY at build time, or falls back to the
// Worker runtime key returned by GET /api/contact.

const BUILD_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string
  reset: (id: string) => void
  remove: (id: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

export type TurnstileHandle = { reset: () => void }

export const turnstileEnabled = Boolean(BUILD_SITE_KEY)

export function Turnstile({ action, handle }: { action: string; handle: RefObject<TurnstileHandle | null> }) {
  const [siteKey, setSiteKey] = useState(BUILD_SITE_KEY)
  const container = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)

  function renderWidget(key = siteKey) {
    if (!key || !window.turnstile || !container.current || widgetId.current !== null) return
    widgetId.current = window.turnstile.render(container.current, {
      sitekey: key,
      action,
      theme: 'auto',
      size: 'flexible',
    })
  }

  useEffect(() => {
    if (BUILD_SITE_KEY) return
    let cancelled = false
    fetch('/api/contact', { method: 'GET', cache: 'no-store' })
      .then(res => (res.ok ? res.json() : null))
      .then((data: { turnstileSiteKey?: string } | null) => {
        if (!cancelled && data?.turnstileSiteKey) {
          setSiteKey(data.turnstileSiteKey)
        }
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    handle.current = { reset: () => { if (widgetId.current !== null) window.turnstile?.reset(widgetId.current) } }
    if (siteKey) renderWidget(siteKey)
    return () => {
      if (widgetId.current !== null) window.turnstile?.remove(widgetId.current)
      widgetId.current = null
      handle.current = null
    }
  }, [siteKey]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!siteKey) return null
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => renderWidget(siteKey)} />
      <div ref={container} className="form-turnstile" />
    </>
  )
}
