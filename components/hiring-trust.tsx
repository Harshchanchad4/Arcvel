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
