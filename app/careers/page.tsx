import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Award, Compass, GraduationCap, MessageSquare, Radar, Rocket } from 'lucide-react'
import { CTA, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { Faq } from '@/components/faq'
import { careerFaqs, careerOpenings, careerProcess, careerValues } from '@/lib/site-data'
import { pageMetadata } from '@/lib/metadata'
import { images } from '@/lib/images'

export const metadata = pageMetadata(
  'Careers: Remote Software & AI Engineering Jobs',
  'Join a remote-first engineering team. Now hiring a Senior Software Engineer, Forward Deployed Engineer, and Software Engineer—real ownership, no bureaucracy.',
  '/careers',
)

const valueIcons = [Award, Compass, MessageSquare, Rocket, Radar, GraduationCap]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: careerFaqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
}

export default function Careers() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="CAREERS AT ARCVEL"
          title="Engineer real products for real clients—and own what you ship."
          copy="Arcvel is a remote-first software and AI engineering team. We build production systems for ambitious companies, and we hire engineers who want real ownership, direct communication, and senior people to learn from."
          primary={{ label: 'See open roles', href: '#open-roles' }}
          secondary={{ label: 'General application', href: '/careers/apply' }}
          trust={['Remote-first', 'Real ownership', 'Senior mentorship']}
        >
          <p className="svc-panel-label">Now hiring · {careerOpenings.length} open roles</p>
          <ul className="svc-panel-list">
            {careerOpenings.map((job, i) => (
              <li key={job.slug}>
                <Link href={`/careers/${job.slug}`} className="hiring-panel-link">
                  <span className="svc-panel-idx">{String(i + 1).padStart(2, '0')}</span> {job.role}
                  <span className="hiring-panel-meta">{job.experience}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="svc-panel-flow">Full-time <span>·</span> Remote <span>·</span> Apply online</p>
        </SplitHero>

        <section id="open-roles" className="section approach-section">
          <div className="shell">
            <SectionHeading eyebrow="OPEN ROLES" title="Roles we're hiring for right now." copy="All roles are full-time and remote. Open a role to read the full description and apply—it takes about five minutes." />
            {careerOpenings.length > 0 ? (
              <div className="role-list mt-12">
                {careerOpenings.map(job => (
                  <Link href={`/careers/${job.slug}`} className="role-card" key={job.slug}>
                    <div className="role-card-main">
                      <div className="role-card-meta">
                        <span className="role-card-team">{job.team}</span>
                        <span className="role-card-tags"><span>{job.type}</span><span>{job.location}</span><span>{job.experience}</span></span>
                      </div>
                      <h3>{job.role}</h3>
                      <p>{job.summary}</p>
                    </div>
                    <span className="role-card-cta">View &amp; apply <ArrowUpRight className="size-4" /></span>
                  </Link>
                ))}
                <div className="role-open-app">
                  <p><strong>Don&apos;t see your role?</strong> Send a general application—we&apos;re always glad to hear from strong engineers and AI specialists.</p>
                  <Link href="/careers/apply" className="card-link">General application <ArrowUpRight className="size-4" /></Link>
                </div>
              </div>
            ) : (
              <div className="roles-empty mt-12">
                <span className="roles-empty-badge">No open roles right now</span>
                <h3>We&apos;re not actively hiring—but we&apos;re always talking to great people.</h3>
                <p>When a role opens up, it starts here. In the meantime, send us a general application telling us what you do and the problems you want to work on. If there&apos;s a fit, we&apos;ll reach out.</p>
                <Link href="/careers/apply" className="button-primary mt-2 inline-flex min-h-12 items-center rounded-sm px-5 py-3">Send a general application <ArrowUpRight className="ml-2 size-4 shrink-0" /></Link>
              </div>
            )}
          </div>
        </section>

        <section id="why-arcvel" className="section shell">
          <SectionHeading eyebrow="WHY ARCVEL" title="A place built for engineers who want to do their best work." copy="We keep the structure flat and the work meaningful—so the people who build here can focus on craft and outcomes, not process." />
          <div className="why-layout">
            <figure className="photo-band photo-band-tall"><Image src={images.teamCafe.src} alt={images.teamCafe.alt} fill sizes="(max-width: 1024px) 100vw, 480px" className="photo-band-img" /></figure>
            <div className="grid content-center gap-x-8 gap-y-10 sm:grid-cols-2">
              {careerValues.map(([title, copy], i) => {
                const Icon = valueIcons[i % valueIcons.length]
                return (
                  <article className="why-item" key={title}>
                    <Icon className="size-5 text-accent" aria-hidden="true" />
                    <div>
                      <h3>{title}</h3>
                      <p>{copy}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section approach-section">
          <div className="shell">
            <SectionHeading eyebrow="HOW WE HIRE" title="A hiring process built to respect your time." copy="No trick puzzles, no endless rounds. A practical conversation about the work you'd actually do—usually wrapped up in a couple of weeks." />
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

        <section id="faq" className="section shell">
          <SectionHeading eyebrow="FAQ" title="Common questions about working at Arcvel." />
          <Faq items={careerFaqs} />
        </section>

        <CTA
          title="Want to build with us?"
          copy="Pick an open role, or send a general application and tell us the problems you want to work on."
          action={{ label: 'Apply now', href: '/careers/apply' }}
          note="Every application is read by an engineer, and you hear back from us either way."
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </main>
    </SiteShell>
  )
}
