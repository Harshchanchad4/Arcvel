import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown} from 'lucide-react'
import { SectionHeading, SiteShell } from '@/components/site'
import { RoleBrowser } from '@/components/role-browser'
import { CareersClosing } from '@/components/careers-closing'
import { CareersLifeList, CareersStats } from '@/components/careers-animated'
import { Faq } from '@/components/faq'
import { careerFaqs, careerProcess, careerValues } from '@/lib/site-data'
import { HomeSteps } from '@/components/home-steps'
import { getCareerOpenings, jobCode } from '@/lib/careers'
import { pageMetadata } from '@/lib/metadata'
import { images } from '@/lib/images'

export async function generateMetadata() {
  const openings = await getCareerOpenings()
  const hiring = openings.length
    ? `Now hiring: ${openings.map(job => job.role).join(', ')}—real ownership, no bureaucracy.`
    : 'Real ownership, senior mentorship, and no bureaucracy. Send us a general application.'
  return pageMetadata('Careers: Remote Software & AI Engineering Jobs', `Join a remote-first engineering team. ${hiring}`, '/careers')
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: careerFaqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
}

export default async function Careers() {
  const careerOpenings = await getCareerOpenings()
  const jobs = careerOpenings.map(({ slug, role, team, type, location, experience, summary }) => ({ slug, code: jobCode(slug), role, team, type, location, experience, summary }))
  const teams = new Set(jobs.map(job => job.team)).size
  const types = [...new Set(jobs.map(job => job.type))]
  const employment = types.length === 1 ? types[0] : types.length > 1 ? 'Mixed' : '—'
  const rolesCopy = jobs.length
    ? 'Open a role to read the full description and apply—it takes about five minutes.'
    : undefined
  return (
    <SiteShell>
      <main className="careers-theme">
        <section className="careers-hero">
          <div className="shell">
            <h1>Find your next role.</h1>
            <p className="careers-lede">
              {jobs.length
                ? `${jobs.length} open ${jobs.length === 1 ? 'position' : 'positions'} across ${teams === 1 ? 'our engineering team' : `${teams} teams`}. Remote-first, real ownership, and senior engineers to learn from.`
                : 'No open roles right now—but we’re always glad to hear from strong engineers and AI specialists.'}
            </p>
            <div className="careers-hero-actions">
              <a href={jobs.length ? '#open-roles' : '/careers/apply'} className="button-primary inline-flex min-h-12 items-center gap-2 rounded-sm px-6 py-3">
                {jobs.length ? <>See open roles <ArrowDown className="size-4" /></> : <>Send a general application</>}
              </a>
              <a href="#life" className="careers-ghost-link">How we work <ArrowDown className="size-4" /></a>
            </div>
            <CareersStats
              stats={[
                { label: 'Open roles', value: jobs.length },
                { label: 'Work model', value: 'Remote-first' },
                { label: 'Hiring process', value: '~2 weeks' },
                { label: 'Employment', value: employment },
              ]}
            />
          </div>
        </section>

        <section id="open-roles" className="section careers-roles">
          <div className="shell">
            <div className="careers-roles-head">
              <SectionHeading eyebrow="OPEN ROLES" title="Roles we're hiring for right now." copy={rolesCopy} />
              <span className="careers-roles-count"><strong>{jobs.length}</strong> open {jobs.length === 1 ? 'role' : 'roles'}</span>
            </div>
            {jobs.length > 0 ? (
              <>
                <RoleBrowser jobs={jobs} />
                <div className="role-open-app mt-6">
                  <p><strong>Don&apos;t see your role?</strong> Send a general application—we&apos;re always glad to hear from strong engineers and AI specialists.</p>
                  <Link href="/careers/apply" className="card-link">General application</Link>
                </div>
              </>
            ) : (
              <div className="roles-empty mt-12">
                <span className="roles-empty-badge">No open roles right now</span>
                <h3>We&apos;re not actively hiring—but we&apos;re always talking to great people.</h3>
                <p>When a role opens up, it starts here. In the meantime, send us a general application telling us what you do and the problems you want to work on. If there&apos;s a fit, we&apos;ll reach out.</p>
                <Link href="/careers/apply" className="button-primary mt-2 inline-flex min-h-12 items-center rounded-sm px-5 py-3">Send a general application</Link>
              </div>
            )}
          </div>
        </section>

        <section id="life" className="section shell">
          <div className="life-layout">
            <div className="life-intro">
              <SectionHeading eyebrow="LIFE AT ARCVEL" title="How we work as a team." copy="We keep the structure flat and the work meaningful—so the people who build here can focus on craft and outcomes, not process." />
              <figure className="photo-band life-photo"><Image src={images.teamCafe.src} alt={images.teamCafe.alt} fill sizes="(max-width: 1024px) 100vw, 480px" className="photo-band-img" /></figure>
            </div>
            <CareersLifeList values={careerValues} />
          </div>
        </section>

        <section className="section approach-section">
          <div className="shell">
            <SectionHeading eyebrow="HOW WE HIRE" title="A hiring process built to respect your time." copy="No trick puzzles, no endless rounds. A practical conversation about the work you'd actually do—usually wrapped up in a couple of weeks." />
            <HomeSteps steps={careerProcess.map(([, title, copy]) => ({ title, copy }))} />
          </div>
        </section>

        <section id="faq" className="section shell">
          <SectionHeading eyebrow="FAQ" title="Common questions about working at arcvel." />
          <Faq items={careerFaqs} />
        </section>

        <CareersClosing title="Don’t see the right role?" copy="Send a general application and tell us the problems you want to work on. If there’s a fit, we’ll reach out." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </main>
    </SiteShell>
  )
}
