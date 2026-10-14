'use client'
import Script from 'next/script'
import { useEffect, useRef, type RefObject } from 'react'

// Cloudflare Turnstile widget for the public forms. Rendered explicitly so each
// form keeps its widget id and can reset it: tokens are single-use, so a form
// that stays on the page after a failed submit needs a fresh one to retry.
//
// The widget adds a hidden `cf-turnstile-response` input inside its container,
// so a FormData built from the surrounding form already carries the token.
// Renders nothing until NEXT_PUBLIC_TURNSTILE_SITE_KEY is set (see lib/turnstile.ts).

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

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

export const turnstileEnabled = Boolean(SITE_KEY)

export function Turnstile({ action, handle }: { action: string; handle: RefObject<TurnstileHandle | null> }) {
  const container = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)

  function render() {
    if (!SITE_KEY || !window.turnstile || !container.current || widgetId.current !== null) return
    widgetId.current = window.turnstile.render(container.current, {
      sitekey: SITE_KEY,
      action,
      theme: 'auto',
      size: 'flexible',
    })
  }

  useEffect(() => {
    handle.current = { reset: () => { if (widgetId.current !== null) window.turnstile?.reset(widgetId.current) } }
    // Client-side navigation back to a form: the script is already loaded, so
    // onReady won't fire again.
    render()
    return () => {
      if (widgetId.current !== null) window.turnstile?.remove(widgetId.current)
      widgetId.current = null
      handle.current = null
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (!SITE_KEY) return null
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={render} />
      <div ref={container} className="form-turnstile" />
    </>
  )
}
