'use client'
import { useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Turnstile, type TurnstileHandle } from '@/components/turnstile'

const PROJECT_TYPES = ['D2C / e-commerce brand', 'Hire developers', 'AI & automation', 'Software engineering', 'Mobile', 'Cloud & DevOps']
const SERVICES = ['Shopify / storefront', 'Conversion & retention', 'Hire developers', 'AI & automation', 'Software engineering', 'Mobile', 'Cloud & DevOps', 'Data & analytics']

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const warmed = useRef(false)
  const turnstile = useRef<TurnstileHandle>(null)
  const projectType = useRef<HTMLSelectElement>(null)

  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get('type')
    if (projectType.current && type && PROJECT_TYPES.includes(type)) {
      projectType.current.value = type
    }
  }, [])

  // Wake the API Worker as soon as someone starts the form, so a cold start is
  // paid while they type rather than after they press submit.
  function warmUp() {
    if (warmed.current) return
    warmed.current = true
    fetch('/api/contact', { method: 'GET', cache: 'no-store' }).catch(() => {})
  }

  if (sent) return (
    <div className="success-card">
      <h2>Thanks—we have your brief.</h2>
      <p>We&apos;ll review the context and follow up within one business day. Not heard back? Email <a href="mailto:business@arcvel.tech">business@arcvel.tech</a>.</p>
    </div>
  )

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const fd = new FormData(e.currentTarget)
    const str = (k: string) => (fd.get(k) ?? '').toString().trim()
    const query = new URLSearchParams(window.location.search)
    const type = str('type')
    const payload = {
      name: str('name'),
      email: str('email'),
      company: str('company'),
      problem: str('problem'),
      type: PROJECT_TYPES.includes(type) ? type : '',
      services: SERVICES.filter(service => query.getAll('help').includes(service)).join(', '),
      _gotcha: str('_gotcha'),
      'cf-turnstile-response': str('cf-turnstile-response'),
    }

    setLoading(true)
    try {
      // The server validates, replies at once, and saves the brief in the
      // background. The short minimum keeps the "Sending…" state from flashing.
      const [res] = await Promise.all([
        fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }),
        new Promise(r => setTimeout(r, 900)),
      ])
      if (!res.ok) {
        // Validation, rate-limit, and config errors carry a message meant for
        // the visitor; anything else (e.g. an HTML error page) falls back.
        const d = await res.json().catch(() => ({}))
        setError(typeof d.error === 'string' ? d.error : 'Something went wrong. Please try again.')
        return
      }
      setSent(true)
    } catch {
      // fetch only throws when the request never completed (offline, dropped
      // connection). The browser's own message ("Failed to fetch") means
      // nothing to a visitor. Their answers stay in the form, so they can retry.
      setError('We couldn’t reach our server. Check your connection and try again—your answers are still here.')
    } finally {
      setLoading(false)
      // Turnstile tokens are single-use; a retry needs a fresh one.
      turnstile.current?.reset()
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} onFocus={warmUp}>
      {/* Honeypot: hidden from real users, tempting to bots. Leave it empty.
          The name must not resemble a real field (e.g. company_url), or browser
          autofill fills it and real submissions get dropped as spam. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        // Browsers never autofill read-only inputs (Chrome ignores autoComplete="off").
        readOnly
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
      />
      <div className="form-row">
        <label><span className="field-label">Name</span><input required name="name" autoComplete="name" /></label>
        <label><span className="field-label">Email</span><input required type="email" name="email" autoComplete="email" /></label>
      </div>
      <div className="form-row">
        <label>
          <span className="field-label">Company <span className="form-optional">optional</span></span>
          <input name="company" autoComplete="organization" />
        </label>
        <label>
          <span className="field-label">Project type <span className="form-optional">optional</span></span>
          <select name="type" ref={projectType} defaultValue="">
            <option value="">Choose a project type</option>
            {PROJECT_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
          </select>
        </label>
      </div>
      <label>
        <span className="field-label">What can we help you with?</span>
        <textarea required name="problem" rows={3} maxLength={5000} placeholder="A couple of lines is enough." />
      </label>
      <Turnstile action="contact" handle={turnstile} />
      {error && <p className="form-error" role="alert">{error}</p>}
      <p className="form-consent">We use your details to reply. See our <a href="/privacy">Privacy Policy</a>.</p>
      <Button className="button-primary min-h-12 w-fit px-6" type="submit" disabled={loading}>
        {loading ? 'Sending…' : <>Send message <Send className="ml-1 size-4 shrink-0" aria-hidden="true" /></>}
      </Button>
    </form>
  )
}
