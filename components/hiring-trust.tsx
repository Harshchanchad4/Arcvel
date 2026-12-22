'use client'

import { CheckCircle2 } from 'lucide-react'
import { motion } from 'motion/react'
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
          {candidateReport.map(([t, c], i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
            >
              <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
              <div>
                <h3>{t}</h3>
                <p>{c}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
