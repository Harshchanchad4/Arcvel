import Link from 'next/link'
import { ArrowUpRight, BadgeCheck, CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '@/components/site'
import { candidateReport, verificationChecks } from '@/lib/site-data'

export function VerificationSection({ tinted = false }: { tinted?: boolean }) {
  return (
    <section id="verification" className={tinted ? 'section approach-section' : 'section shell'}>
      <div className={tinted ? 'shell' : undefined}>
      <SectionHeading title="How we vet every candidate" copy="No one reaches your shortlist until an engineer has vouched for them. Every candidate passes all five checks below, so your time goes on conversations, not screening." />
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
            <p>Only candidates who pass all five checks reach you, each with a written report your team can read in minutes.</p>
            <Link href="/recruitment#shortlist" className="card-link mt-3!">What the report includes <ArrowUpRight className="size-4" /></Link>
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
        <SectionHeading title="What you receive" copy="Each candidate comes with a written report for hiring managers and HR, not just engineers." />
        <ul className="report-list">
          {candidateReport.map(([t, c]) => (
            <li key={t} className="reveal"><CheckCircle2 className="size-5 shrink-0" aria-hidden="true" /><div><h3>{t}</h3><p>{c}</p></div></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
