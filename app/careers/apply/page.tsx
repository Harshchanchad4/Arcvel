import { SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { ApplicationForm } from '@/components/application-form'
import { getCareerOpenings } from '@/lib/careers'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'Apply to Arcvel — Careers',
  'Apply for an open engineering role at Arcvel, or send a general application. Attach your CV and an engineer will read it.',
  '/careers/apply',
)

export default async function CareersApply() {
  const careerOpenings = await getCareerOpenings()
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="CAREERS · APPLY"
          title="Apply to join Arcvel."
          copy="Pick the role you're applying for—or send a general application if none fits yet. Attach your CV and tell us briefly what you want to work on."
          primary={{ label: 'Start your application', href: '#apply' }}
          secondary={{ label: 'See open roles', href: '/careers#open-roles' }}
          trust={['Read by an engineer', 'Reply within a week', 'Remote-first']}
        >
          <p className="svc-panel-label">Open roles</p>
          <ul className="svc-panel-list">
            {careerOpenings.length === 0 && <li>No open roles right now. Send a general application below.</li>}
            {careerOpenings.map((job, i) => (
              <li key={job.slug}>
                <a href={`/careers/${job.slug}`} className="hiring-panel-link">
                  <span className="svc-panel-idx">{String(i + 1).padStart(2, '0')}</span> {job.role}
                  <span className="hiring-panel-meta">{job.experience}</span>
                </a>
              </li>
            ))}
          </ul>
        </SplitHero>

        <section id="apply" className="section shell apply-section">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="eyebrow justify-center">APPLICATION</p>
              <h2 className="mt-4 text-balance text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">Tell us about yourself.</h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">Takes about five minutes. Everything marked optional can be skipped.</p>
            </div>
            <ApplicationForm roles={careerOpenings.map(job => job.role)} />
          </div>
        </section>
      </main>
    </SiteShell>
  )
}
