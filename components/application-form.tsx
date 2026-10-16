'use client'
import { useRef, useState } from 'react'
import { FileText, Send, Upload, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CV_MAX_MB, GENERAL_APPLICATION } from '@/lib/careers-config'
import { Turnstile, type TurnstileHandle } from '@/components/turnstile'

const CV_ACCEPT = '.pdf,.doc,.docx'

/**
 * Job application form. With `role`, it applies for that role; without it,
 * the applicant picks from `roles` (or a general application).
 */
export function ApplicationForm({ role, roles = [] }: { role?: string; roles?: string[] }) {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [cv, setCv] = useState<File | null>(null)
  const turnstile = useRef<TurnstileHandle>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const warmed = useRef(false)

  // Wake the API Worker as soon as someone starts the form, so a cold start is
  // paid while they type rather than after they press submit.
  function warmUp() {
    if (warmed.current) return
    warmed.current = true
    fetch('/api/careers', { method: 'GET', cache: 'no-store' }).catch(() => {})
  }

  function pickCv(file: File | null) {
    setError('')
    if (!file) return setCv(null)
    const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
    if (!['pdf', 'doc', 'docx'].includes(ext)) {
      setError('Your CV must be a PDF or Word document.')
    } else if (file.size > CV_MAX_MB * 1024 * 1024) {
      setError(`Your CV must be ${CV_MAX_MB} MB or smaller.`)
    } else {
      return setCv(file)
    }
    setCv(null)
    if (fileInput.current) fileInput.current.value = ''
  }

  function clearCv() {
    setCv(null)
    if (fileInput.current) fileInput.current.value = ''
  }

  if (sent) return (
    <div className="success-card">
      <h2>Thanks—your application is in.</h2>
      <p>An engineer on our team will read it and get back to you within a week, whatever the outcome. Questions in the meantime? Email <a href="mailto:business@arcvel.tech">business@arcvel.tech</a>.</p>
    </div>
  )

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    if (!cv) return setError('Please attach your CV.')
    const fd = new FormData(e.currentTarget)
    // The file input is cleared on a bad pick, so set the chosen CV explicitly.
    fd.set('cv', cv)
    for (const k of ['experience', 'notice', 'referral']) if (fd.get(k) === 'Choose one') fd.set(k, '')

    setLoading(true)
    try {
      const [res] = await Promise.all([
        fetch('/api/careers', { method: 'POST', body: fd }),
        new Promise(r => setTimeout(r, 900)),
      ])
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        setError(typeof d.error === 'string' ? d.error : 'Something went wrong. Please try again.')
        return
      }
      setSent(true)
    } catch {
      setError('We couldn’t reach our server. Check your connection and try again—your answers are still here.')
    } finally {
      setLoading(false)
      // Turnstile tokens are single-use; a retry needs a fresh one.
      turnstile.current?.reset()
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} onFocus={warmUp}>
      {/* Honeypot: hidden from real users, tempting to bots. Leave it empty. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        readOnly
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
      />
      {role ? (
        <input type="hidden" name="role" value={role} />
      ) : (
        <label><span className="field-label">Role you&apos;re applying for</span>
          <select required name="role" defaultValue="">
            <option value="" disabled>Choose one</option>
            {roles.map(r => <option key={r}>{r}</option>)}
            <option>{GENERAL_APPLICATION}</option>
          </select>
        </label>
      )}
      <div className="form-row">
        <label><span className="field-label">Full Name</span><input required name="name" autoComplete="name" /></label>
        <label><span className="field-label">Email</span><input required type="email" name="email" autoComplete="email" /></label>
      </div>
      <div className="form-row">
        <label><span className="field-label">Phone <span className="form-optional">optional</span></span><input type="tel" name="phone" autoComplete="tel" /></label>
        <label><span className="field-label">Current Location</span><input required name="location" placeholder="City, Country" autoComplete="address-level2" /></label>
      </div>
      <div className="form-row">
        <label><span className="field-label">LinkedIn <span className="form-optional">optional</span></span><input type="url" name="linkedin" placeholder="https://linkedin.com/in/…" /></label>
        <label><span className="field-label">GitHub or Portfolio <span className="form-optional">optional</span></span><input type="url" name="portfolio" placeholder="https://" /></label>
      </div>
      <div className="form-row">
        <label><span className="field-label">Years of Experience</span>
          <select required name="experience" defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>0–2 years</option>
            <option>2–3 years</option>
            <option>3–5 years</option>
            <option>5–8 years</option>
            <option>8+ years</option>
          </select>
        </label>
        <label><span className="field-label">Notice Period <span className="form-optional">optional</span></span>
          <select name="notice" defaultValue="Choose one">
            <option>Choose one</option>
            <option>Immediately</option>
            <option>Within 2 weeks</option>
            <option>1 month</option>
            <option>2 months</option>
            <option>3 months or more</option>
          </select>
        </label>
      </div>

      <div className="form-fieldset">
        <span className="form-field-label">CV / Resume <span className="form-optional">PDF or Word · max {CV_MAX_MB} MB</span></span>
        {cv ? (
          <div className="cv-file">
            <FileText className="size-5 shrink-0 text-accent" aria-hidden="true" />
            <span className="cv-file-name">{cv.name}</span>
            <span className="cv-file-size">{(cv.size / 1024 / 1024).toFixed(1)} MB</span>
            <button type="button" className="cv-file-remove" onClick={clearCv} aria-label="Remove CV"><X className="size-4" /></button>
          </div>
        ) : (
          <label
            className="cv-drop"
            onDragOver={e => { e.preventDefault(); e.currentTarget.classList.add('is-dragging') }}
            onDragLeave={e => e.currentTarget.classList.remove('is-dragging')}
            onDrop={e => { e.preventDefault(); e.currentTarget.classList.remove('is-dragging'); pickCv(e.dataTransfer.files[0] ?? null) }}
          >
            <Upload className="size-5 text-accent" aria-hidden="true" />
            <span><strong>Upload your CV</strong> or drag it here</span>
            <input ref={fileInput} type="file" name="cv" accept={CV_ACCEPT} onChange={e => pickCv(e.target.files?.[0] ?? null)} />
          </label>
        )}
      </div>

      <label><span className="field-label">Why this role?</span><textarea required name="note" rows={6} maxLength={3000} placeholder="A few lines on what you've built, the problems you enjoy, and why this role fits. Links to work you're proud of are welcome." /></label>
      <label><span className="field-label">How did you hear about us? <span className="form-optional">optional</span></span>
        <select name="referral" defaultValue="Choose one">
          <option>Choose one</option>
          <option>LinkedIn</option>
          <option>Referral</option>
          <option>Google / search</option>
          <option>Job board</option>
          <option>Social media</option>
          <option>Other</option>
        </select>
      </label>
      <Turnstile action="application" handle={turnstile} />
      {error && <p className="form-error" role="alert">{error}</p>}
      <p className="form-consent">By applying, you agree that we store your details and CV to assess your application, as described in our <a href="/privacy">Privacy Policy</a>.</p>
      <Button className="button-primary mx-auto mt-2 min-h-14 w-fit rounded-sm px-10 py-4 text-base" type="submit" disabled={loading}>
        {loading ? 'Sending…' : <>Submit Application <Send className="ml-2 size-5 shrink-0" /></>}
      </Button>
    </form>
  )
}
