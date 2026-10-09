import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const reassurances: [string, string][] = [
  ['Read by an engineer', 'Every application is reviewed by someone who does the work—not a keyword filter.'],
  ['A reply either way', 'You hear back from us, usually within a week, whether or not there’s a fit.'],
  ['No trick puzzles', 'Our interviews are practical conversations about the work you’d actually do here.'],
]

/** Closing call-to-action band shared by the careers pages. */
export function CareersClosing({ title, copy, applyHref = '/careers/apply' }: { title: string; copy: string; applyHref?: string }) {
  return (
    <section className="careers-closing">
      <div className="shell">
        <div className="careers-closing-card">
          <div>
            <p className="eyebrow">GET STARTED</p>
            <h2>{title}</h2>
            <p className="careers-closing-copy">{copy}</p>
            <div className="careers-hero-actions">
              {applyHref.startsWith('#')
                // A plain <a>: next/link ignores a click on a same-page hash it has already navigated to.
                ? <a href={applyHref} className="button-primary inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3">Apply now <ArrowUpRight className="size-4" /></a>
                : <Link href={applyHref} className="button-primary inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3">Apply now <ArrowUpRight className="size-4" /></Link>}
              <Link href="/careers#open-roles" className="careers-ghost-link">See open roles <ArrowUpRight className="size-4" /></Link>
            </div>
          </div>
          <ol className="careers-closing-points">
            {reassurances.map(([title, copy], i) => (
              <li key={title}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
