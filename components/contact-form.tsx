'use client'
import { useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Turnstile, type TurnstileHandle } from '@/components/turnstile'

// `compact` keeps only what's needed to start a conversation (the API requires
// name, email, and problem); the /contact page shows the full brief.
const HELP = ['Shopify / storefront', 'Conversion & retention', 'Hire developers', 'AI & automation', 'Software engineering', 'Mobile', 'Cloud & DevOps', 'Data & analytics']

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false)
  const [budget, setBudget] = useState('Choose one')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const warmed = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)

  // Footer "Get Started" links arrive with ?type=…&help=… to pre-fill the brief.
  // Read once on mount from location (not useSearchParams) so the page stays static.
  useEffect(() => {
    const form = formRef.current
    if (!form) return
    const q = new URLSearchParams(window.location.search)
    const type = q.get('type')
    const select = form.elements.namedItem('type') as HTMLSelectElement | null
    if (type && select && Array.from(select.options).some(o => o.value === type)) select.value = type
    const help = q.getAll('help')
    form.querySelectorAll<HTMLInputElement>('input[name="services"]').forEach(box => { if (help.includes(box.value)) box.checked = true })
  }, [])
  const turnstile = useRef<TurnstileHandle>(null)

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
    const clean = (v: string) => (v === 'Choose one' ? '' : v)
    const budgetRaw = str('budget')
    const payload = {
      name: str('name'),
      email: str('email'),
      phone: str('phone'),
      role: str('role'),
      company: str('company'),
      website: str('website'),
      type: clean(str('type')),
      services: fd.getAll('services').map(s => s.toString()).join(', '),
      problem: str('problem'),
      timeline: clean(str('timeline')),
      budget: budgetRaw === 'Custom range' ? str('budgetCustom') : clean(budgetRaw),
      referral: clean(str('referral')),
      _gotcha: str('_gotcha'), // honeypot — must stay empty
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
    <form ref={formRef} className="contact-form" onSubmit={handleSubmit} onFocus={warmUp}>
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
      {compact ? <>
      <div className="form-row">
        <label><span className="field-label">Full Name</span><input required name="name" autoComplete="name" /></label>
        <label><span className="field-label">Work Email</span><input required type="email" name="email" autoComplete="email" /></label>
      </div>
      <label><span className="field-label">Company <span className="form-optional">optional</span></span><input name="company" autoComplete="organization" /></label>
      <fieldset className="form-fieldset">
        <span className="form-field-label">What do you need help with? <span className="form-optional">(select any)</span></span>
        <div className="form-checks">
          {HELP.map(s => (
            <label className="form-check" key={s}><input type="checkbox" name="services" value={s} /><span>{s}</span></label>
          ))}
        </div>
      </fieldset>
      <label><span className="field-label">What are you trying to solve?</span><textarea required name="problem" rows={4} maxLength={5000} placeholder="A few lines is enough: the problem and what a good outcome looks like." /></label>
      </> : <>
      <div className="form-row">
        <label><span className="field-label">Full Name</span><input required name="name" autoComplete="name" /></label>
        <label><span className="field-label">Work Email</span><input required type="email" name="email" autoComplete="email" /></label>
      </div>
      <div className="form-row">
        <label><span className="field-label">Phone <span className="form-optional">optional</span></span><input type="tel" name="phone" autoComplete="tel" /></label>
        <label><span className="field-label">Your Role <span className="form-optional">optional</span></span><input name="role" placeholder="e.g. Founder, CTO, Product Lead" /></label>
      </div>
      <div className="form-row">
        <label><span className="field-label">Company <span className="form-optional">optional</span></span><input name="company" autoComplete="organization" /></label>
        <label><span className="field-label">Company Website <span className="form-optional">optional</span></span><input type="url" name="website" placeholder="https://" autoComplete="url" /></label>
      </div>
      <label><span className="field-label">Project Type</span><select name="type"><option>Choose one</option><option>D2C / e-commerce brand</option><option>Hire developers</option><option>AI &amp; automation</option><option>Software engineering</option><option>Mobile</option><option>Cloud &amp; DevOps</option></select></label>
      <fieldset className="form-fieldset">
        <span className="form-field-label">What do you need help with? <span className="form-optional">(select any)</span></span>
        <div className="form-checks">
          {HELP.map(s => (
            <label className="form-check" key={s}><input type="checkbox" name="services" value={s} /><span>{s}</span></label>
          ))}
        </div>
      </fieldset>
      <label><span className="field-label">What are you trying to solve?</span><textarea required name="problem" rows={6} maxLength={5000} placeholder="Describe the problem, what you've tried, and what a good outcome looks like." /></label>
      <div className="form-row">
        <label><span className="field-label">Expected Timeline</span><select name="timeline"><option>Choose one</option><option>Exploring</option><option>Next 1–3 months</option><option>Immediate</option></select></label>
        <label><span className="field-label">Budget Range</span>
          <select name="budget" value={budget} onChange={e => setBudget(e.target.value)}>
            <option>Choose one</option>
            <option>$1k – $5k (≈ ₹1L – ₹4L)</option>
            <option>$5k – $10k (≈ ₹4L – ₹9L)</option>
            <option>$10k – $25k (≈ ₹9L – ₹22L)</option>
            <option>Custom range</option>
          </select>
        </label>
      </div>
      {budget === 'Custom range' && (
        <label><span className="field-label">Your budget range</span><input required name="budgetCustom" placeholder="e.g. $30k – $50k, or ₹25L – ₹40L" /></label>
      )}
      <label><span className="field-label">How did you hear about us? <span className="form-optional">optional</span></span>
        <select name="referral">
          <option>Choose one</option>
          <option>Google / search</option>
          <option>Referral</option>
          <option>LinkedIn</option>
          <option>Social media</option>
          <option>Blog / article</option>
          <option>Other</option>
        </select>
      </label>
      </>}
      <Turnstile action="contact" handle={turnstile} />
      {error && <p className="form-error">{error}</p>}
      <p className="form-consent">We use your details only to reply to this brief, as described in our <a href="/privacy">Privacy Policy</a>.</p>
      <Button className={`button-primary mt-2 min-h-14 w-fit rounded-sm px-10 py-4 text-base ${compact ? '' : 'mx-auto'}`} type="submit" disabled={loading}>
        {loading ? 'Sending…' : <>{compact ? 'Send message' : 'Send Project Brief'} <Send className="ml-2 size-5 shrink-0" /></>}
      </Button>
    </form>
  )
}
