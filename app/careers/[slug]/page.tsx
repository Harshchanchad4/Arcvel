import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Briefcase, Check, Clock, Layers, MapPin } from 'lucide-react'
import { SectionHeading, SiteShell } from '@/components/site'
import { ApplicationForm } from '@/components/application-form'
import { CareersClosing } from '@/components/careers-closing'
import { JobCard } from '@/components/job-card'
import { careerProcess } from '@/lib/site-data'
import { getCareerOpenings, jobCode } from '@/lib/careers'
import { pageMetadata } from '@/lib/metadata'

const findJob = async (slug: string) => (await getCareerOpenings()).find(job => job.slug === slug)

// Only roles open at build time get a page; anything else is a 404 rather than
// a runtime render (pages are served prebuilt from Workers static assets).
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getCareerOpenings()).map(job => ({ slug: job.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const job = await findJob(slug)
  if (!job) return pageMetadata('Careers', 'Open roles at Arcvel.', '/careers')
  return pageMetadata(`${job.role} (${job.location}) — Careers`, job.summary, `/careers/${job.slug}`)
}

export default async function CareerRole({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const job = await findJob(slug)
  if (!job) notFound()

  const openings = await getCareerOpenings()
  const code = jobCode(job.slug)
  const posted = new Date(job.posted).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
  const similarRoles = openings
    .map((other, index) => ({ other, index }))
    .filter(({ other }) => other.slug !== job.slug)
    .slice(0, 3)
  const facts = [['Team', job.team], ['Location', job.location], ['Type', job.type], ['Experience', job.experience], ['Posted', posted]]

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
        <section className="careers-hero job-hero">
          <span className="careers-watermark" aria-hidden="true">arcvel</span>
          <div className="shell">
            <Link href="/careers#open-roles" className="job-back"><ArrowLeft className="size-4" aria-hidden="true" /> All open roles</Link>
            <p className="careers-kicker">OPEN ROLE <span>/</span> <em>{code}</em></p>
            <h1>{job.role}</h1>
            <ul className="job-chips">
              <li><MapPin className="size-4" aria-hidden="true" />{job.location}</li>
              <li><Briefcase className="size-4" aria-hidden="true" />{job.type}</li>
              <li><Layers className="size-4" aria-hidden="true" />{job.team}</li>
              <li><Clock className="size-4" aria-hidden="true" />{job.experience}</li>
            </ul>
            <p className="careers-lede">{job.summary}</p>
            <div className="careers-hero-actions">
              <a href="#apply" className="button-primary inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3">Apply for this role <ArrowUpRight className="size-4" /></a>
              <Link href="/careers#open-roles" className="careers-ghost-link">See other roles <ArrowUpRight className="size-4" /></Link>
            </div>
          </div>
        </section>

        <section className="shell job-body">
          <div className="job-main">
            <article className="job-panel">
              <h2 className="job-panel-title">About the role</h2>
              <p className="job-panel-lede">{job.summary}</p>
              <p className="job-panel-note">Here&apos;s what you&apos;d own, what we look for, and what would give you a head start. If you match most of it, apply—nobody matches every line.</p>
            </article>

            <article className="job-panel">
              <h2 className="job-panel-title">What you&apos;ll do</h2>
              <ol className="job-numbered">
                {job.responsibilities.map((item, i) => (
                  <li key={item}><span>{String(i + 1).padStart(2, '0')}</span><p>{item}</p></li>
                ))}
              </ol>
            </article>

            <article className="job-panel">
              <h2 className="job-panel-title">What we&apos;re looking for</h2>
              <ul className="job-bullets">{job.requirements.map(item => <li key={item}>{item}</li>)}</ul>
            </article>

            <article className="job-panel">
              <h2 className="job-panel-title">Nice to have</h2>
              <ul className="job-bullets">{job.niceToHave.map(item => <li key={item}>{item}</li>)}</ul>
            </article>

            <article className="job-panel">
              <h2 className="job-panel-title">You&apos;ll work with</h2>
              <div className="job-stack">{job.stack.map(s => <span key={s}>{s}</span>)}</div>
            </article>
          </div>

          <aside className="job-snapshot" aria-label="Role snapshot">
            <p className="job-snapshot-label">Role snapshot <span>{code}</span></p>
            <h2>{job.role}</h2>
            <dl>
              {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            <a href="#apply" className="button-primary flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3">Apply for this role <ArrowUpRight className="size-4" /></a>
            <Link href="/careers#open-roles" className="job-snapshot-secondary">See other roles</Link>
            <ul className="job-snapshot-points">
              <li><Check className="size-4" aria-hidden="true" /> Takes about five minutes</li>
              <li><Check className="size-4" aria-hidden="true" /> Read by an engineer</li>
              <li><Check className="size-4" aria-hidden="true" /> A reply either way</li>
            </ul>
            <p className="job-snapshot-help">Questions about the role? <Link href="/contact">Get in touch</Link></p>
          </aside>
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
              <p className="eyebrow justify-center">APPLY · {code}</p>
              <h2 className="mt-4 text-balance text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">Apply for {job.role}.</h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">Takes about five minutes. Attach your CV and tell us briefly why this role fits—an engineer reads every application.</p>
            </div>
            <ApplicationForm role={job.role} />
          </div>
        </section>

        {similarRoles.length > 0 && (
          <section className="section shell pt-0">
            <SectionHeading eyebrow="SIMILAR ROLES" title="Other roles you might like." action={{ label: 'All open roles', href: '/careers#open-roles' }} />
            <div className="job-grid">
              {similarRoles.map(({ other, index }) => (
                <JobCard key={other.slug} index={index} job={{ slug: other.slug, code: jobCode(other.slug), role: other.role, team: other.team, type: other.type, location: other.location, experience: other.experience, summary: other.summary }} />
              ))}
            </div>
          </section>
        )}

        <CareersClosing title="Ready to apply?" copy={`Apply for ${job.role} in about five minutes, or browse the other roles we're hiring for.`} applyHref="#apply" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }} />
      </main>
    </SiteShell>
  )
}
