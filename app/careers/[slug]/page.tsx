import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { ApplicationForm } from '@/components/application-form'
import { careerOpenings, careerProcess } from '@/lib/site-data'
import { pageMetadata } from '@/lib/metadata'

const findJob = (slug: string) => careerOpenings.find(job => job.slug === slug)

export async function generateStaticParams() {
  return careerOpenings.map(job => ({ slug: job.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const job = findJob(slug)
  if (!job) return pageMetadata('Careers', 'Open roles at Arcvel.', '/careers')
  return pageMetadata(`${job.role} (${job.location}) — Careers`, job.summary, `/careers/${job.slug}`)
}

export default async function CareerRole({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const job = findJob(slug)
  if (!job) notFound()

  const otherRoles = careerOpenings.filter(other => other.slug !== job.slug)

  const jobPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.role,
    description: `<p>${job.summary}</p><h3>What you'll do</h3><ul>${job.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul><h3>What we're looking for</h3><ul>${job.requirements.map(r => `<li>${r}</li>`).join('')}</ul><h3>Nice to have</h3><ul>${job.niceToHave.map(r => `<li>${r}</li>`).join('')}</ul>`,
    datePosted: job.posted,
    employmentType: 'FULL_TIME',
    jobLocationType: 'TELECOMMUTE',
    hiringOrganization: { '@type': 'Organization', name: 'Arcvel AI Solutions', sameAs: 'https://arcvel.ai' },
    url: `https://arcvel.ai/careers/${job.slug}`,
  }

  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow={`CAREERS · ${job.team.toUpperCase()}`}
          title={job.role}
          copy={job.summary}
          primary={{ label: 'Apply for this role', href: '#apply' }}
          secondary={{ label: 'All open roles', href: '/careers#open-roles' }}
          trust={[job.type, job.location, job.experience]}
        >
          <p className="svc-panel-label">Role at a glance</p>
          <dl className="role-facts">
            {[['Team', job.team], ['Type', job.type], ['Location', job.location], ['Experience', job.experience]].map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p className="svc-panel-label mt-6">You'll work with</p>
          <div className="tag-list">{job.stack.map(s => <span key={s}>{s}</span>)}</div>
        </SplitHero>

        <section className="section shell">
          <SectionHeading eyebrow="THE ROLE" title="What the work looks like." copy="Here's what you'd own, what we look for, and what would give you a head start. If you match most of it, apply—nobody matches every line." />
          <div className="role-detail-grid">
            {([
              ["What you'll do", job.responsibilities],
              ["What we're looking for", job.requirements],
              ['Nice to have', job.niceToHave],
            ] as const).map(([heading, items]) => (
              <article className="role-detail-block" key={heading}>
                <h3>{heading}</h3>
                <ul>{items.map(item => <li key={item}><Check className="size-4 shrink-0" aria-hidden="true" /> {item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section approach-section">
          <div className="shell">
            <SectionHeading eyebrow="HOW WE HIRE" title="What happens after you apply." copy="No trick puzzles, no endless rounds. Usually wrapped up in a couple of weeks." />
            <div className="process-grid">
              {careerProcess.map(([number, title, copy]) => (
                <article className="process-step" key={number}>
                  <span className="process-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="apply" className="section shell apply-section">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="eyebrow justify-center">APPLY</p>
              <h2 className="mt-4 text-balance text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">Apply for {job.role}.</h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">Takes about five minutes. Attach your CV and tell us briefly why this role fits—an engineer reads every application.</p>
            </div>
            <ApplicationForm role={job.role} />
          </div>
        </section>

        {otherRoles.length > 0 && (
          <section className="section shell pt-0">
            <p className="eyebrow">OTHER OPEN ROLES</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {otherRoles.map(other => (
                <Link href={`/careers/${other.slug}`} className="role-link-card" key={other.slug}>
                  <span className="role-card-team">{other.team}</span>
                  <h3>{other.role}</h3>
                  <span className="role-card-tags"><span>{other.location}</span><span>{other.experience}</span></span>
                  <ArrowUpRight className="role-link-arrow size-5" aria-hidden="true" />
                </Link>
              ))}
            </div>
            <Link href="/careers" className="card-link mt-8"><ArrowLeft className="size-4" /> Back to careers</Link>
          </section>
        )}

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }} />
      </main>
    </SiteShell>
  )
}
