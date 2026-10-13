import { CheckCircle2 } from 'lucide-react'
import { VettingPipeline } from '@/components/vetting-pipeline'
import { SectionHeading } from '@/components/site'
import { candidateReport, verificationChecks } from '@/lib/site-data'

export function VerificationSection({ tinted = false }: { tinted?: boolean }) {
  return (
    <section id="verification" className={tinted ? 'section approach-section' : 'section shell'}>
      <div className={tinted ? 'shell' : undefined}>
        <VettingPipeline checks={verificationChecks} />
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
