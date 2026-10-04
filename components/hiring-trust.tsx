import Link from 'next/link'
import { ArrowUpRight, BadgeCheck, CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '@/components/site'
import { candidateReport, sampleShortlist, verificationChecks } from '@/lib/site-data'

export function VerificationSection({ tinted = false }: { tinted?: boolean }) {
  return (
    <section id="verification" className={tinted ? 'section approach-section' : 'section shell'}>
      <div className={tinted ? 'shell' : undefined}>
      <SectionHeading eyebrow="HOW WE VERIFY" title="No candidate reaches you until an engineer has vouched for them." copy="Hiring a developer is a trust problem. Every person on a shortlist has completed all five checks below, so you spend your time on conversations, not on screening." />
      <div className="verify-grid">
        {verificationChecks.map(([title, copy], i) => (
          <article className="verify-item" key={title}>
            <span className="verify-num">{String(i + 1).padStart(2, '0')}</span>
            <div><h3>{title}</h3><p>{copy}</p></div>
          </article>
        ))}
        {/* The outcome of the five checks — completes the grid without inventing a sixth check. */}
        <article className="verify-item verify-outcome">
          <span className="verify-num"><BadgeCheck className="size-4" aria-hidden="true" /></span>
          <div>
            <h3>Your verified shortlist</h3>
            <p>Only candidates who pass all five checks reach you—each with a written report your team can read in minutes.</p>
            <Link href="/recruitment#shortlist" className="card-link mt-3!">See what you receive <ArrowUpRight className="size-4" /></Link>
          </div>
        </article>
      </div>
      </div>
    </section>
  )
}

export function SampleShortlist({ tinted = true }: { tinted?: boolean }) {
  return (
    <section id="shortlist" className={tinted ? 'section approach-section' : 'section'}>
      <div className="shell">
        <SectionHeading eyebrow="WHAT YOU RECEIVE" title="A short, readable shortlist—with the evidence attached." copy="Each candidate arrives with a report written for hiring managers and HR, not just engineers. The profiles below are illustrative examples of the format." />
        <div className="shortlist-grid">
          {sampleShortlist.map(c => (
            <article className="shortlist-card" key={c.role}>
              <span className="shortlist-tag">EXAMPLE PROFILE</span>
              <h3>{c.role}</h3>
              <p className="shortlist-level">{c.level}</p>
              <div className="shortlist-skills">{c.skills.map(s => <span key={s}>{s}</span>)}</div>
              <p className="shortlist-note">{c.note}</p>
              <ul className="shortlist-checks">{c.checks.map(k => <li key={k}><BadgeCheck className="size-4 shrink-0 text-accent" aria-hidden="true" />{k} verified</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="report-panel">
          <p className="svc-panel-label">Every candidate report includes</p>
          <ul>{candidateReport.map(([t, c]) => <li key={t}><CheckCircle2 className="size-4 shrink-0 text-accent" aria-hidden="true" /><span><strong>{t}.</strong> {c}</span></li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export function HireDevelopersBand() {
  return (
    <section className="section approach-section">
      <div className="shell"><div className="hire-band">
        <div className="hire-band-copy">
          <p className="eyebrow">FOR HR &amp; HIRING TEAMS</p>
          <h2>Find developers you can trust—vetted by engineers, not keyword filters.</h2>
          <p>Tell us the role. We bring you a short list of developers who have passed identity, skills, interview, and reference checks, each with a report you can read in minutes.</p>
          <div className="hire-band-actions">
            <Link href="/contact" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Request developers <ArrowUpRight className="ml-2 size-4 shrink-0" /></Link>
            <Link href="/recruitment#verification" className="hire-band-secondary">See how we verify <ArrowUpRight className="size-4 shrink-0" /></Link>
          </div>
          <ul className="hire-band-points">
            {['Shortlist in days', 'Replacement guarantee', 'Engineer-verified'].map(p => <li key={p}><CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />{p}</li>)}
          </ul>
        </div>

        <div className="verify-card" aria-label="Example of a candidate verification report">
          <div className="verify-card-head">
            <span className="verify-avatar" aria-hidden="true">SB</span>
            <div>
              <strong>Senior Backend Engineer</strong>
              <small>Example candidate report</small>
            </div>
            <span className="verify-status">Verified</span>
          </div>
          <ul className="verify-list">
            {verificationChecks.map(([title]) => (
              <li key={title}><BadgeCheck className="size-4 shrink-0" aria-hidden="true" /><span>{title}</span><em>Passed</em></li>
            ))}
          </ul>
          <div className="verify-card-foot">
            <span className="verify-progress" aria-hidden="true"><span /></span>
            <small>5 of 5 checks complete · report ready for your team</small>
          </div>
        </div>
      </div></div>
    </section>
  )
}
