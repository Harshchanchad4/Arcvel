import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown } from 'lucide-react'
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
    ? `Current openings include ${openings.slice(0, 2).map(job => job.role).join(' and ')}.`
    : 'See how we work and what to expect when you apply.'
  return pageMetadata('Careers and Remote Engineering Jobs', `Explore jobs at Arcvel, a remote-first software engineering team. ${hiring}`, '/careers')
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: careerFaqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
}

export default async function Careers() {
  const careerOpenings = await getCareerOpenings()
  const jobs = careerOpenings.map(({ slug, role, team, type, location, experience, summary }) => ({ slug, code: jobCode(slug), role, team, type, location, experience, summary }))
  const hasOpenings = jobs.length > 0
  const rolesCopy = hasOpenings
    ? 'Each listing covers the responsibilities, experience, and location before you apply.'
    : 'There are no open roles right now. You can still tell us what kind of work you’d like to do.'
  return (
    <SiteShell>
      <main className="careers-theme">
        <section className="careers-hero">
          <div className="shell">
            <div className="careers-hero-grid">
              <div>
                <h1>Build software with us.</h1>
                <p className="careers-lede">Work directly with senior engineers on storefronts, CRM, and software that clients use every day. We’re remote-first and give people ownership over the work they ship.</p>
                <div className="careers-hero-actions">
                  {hasOpenings ? (
                    <a href="#open-roles" className="button-primary inline-flex min-h-12 items-center gap-2 px-6 py-3">
                      See open roles <ArrowDown className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href="/careers/apply" className="button-primary inline-flex min-h-12 items-center px-6 py-3">Send a general application</Link>
                  )}
                  <a href="#life" className="careers-ghost-link">How we work <ArrowDown className="size-4" aria-hidden="true" /></a>
                </div>
              </div>
              <figure className="careers-hero-photo">
                <Image src={images.teamCafe.src} alt={images.teamCafe.alt} fill preload sizes="(max-width: 800px) 100vw, 520px" />
              </figure>
            </div>
            <CareersStats stats={[
              { label: 'Open roles', value: jobs.length },
              { label: 'Work model', value: 'Remote-first' },
              { label: 'Typical hiring timeline', value: 'About 2 weeks' },
            ]} />
          </div>
        </section>

        <section id="open-roles" className="section careers-roles">
          <div className="shell">
            <SectionHeading title="Open roles" copy={rolesCopy} />
            {hasOpenings ? <RoleBrowser jobs={jobs} /> : (
              <Link href="/careers/apply" className="card-link mt-6">Send a general application</Link>
            )}
          </div>
        </section>

        <section id="life" className="section shell">
          <div className="life-layout">
            <div className="life-intro">
              <SectionHeading title="How we work as a team" copy="You’ll work in a small team, share progress directly, and learn through review and hands-on delivery." />
            </div>
            <CareersLifeList values={careerValues} />
          </div>
        </section>

        <section id="hiring-process" className="section approach-section">
          <div className="shell">
            <SectionHeading title="What happens after you apply" copy="We usually wrap up in about two weeks. Here’s what to expect at each step." />
            <HomeSteps steps={careerProcess.map(([, title, copy]) => ({ title, copy }))} />
          </div>
        </section>

        <section id="faq" className="section shell">
          <SectionHeading title="Common questions about working at Arcvel" />
          <Faq items={careerFaqs} />
        </section>

        <CareersClosing applyLabel="Send a general application" showRolesLink={hasOpenings} title="Don’t see the right role?" copy="Send a general application and tell us the problems you want to work on. If there’s a fit, we’ll reach out." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </main>
    </SiteShell>
  )
}
