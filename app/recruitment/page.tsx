import Link from 'next/link'
import { CTA, CardGrid, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { Faq } from '@/components/faq'
import { SampleShortlist, VerificationSection } from '@/components/hiring-trust'
import { PositionBoard } from '@/components/position-board'
import { recruitmentFaqs, recruitmentModels, recruitmentPositions } from '@/lib/site-data'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'Hire Vetted Software Developers and AI Engineers',
  'Hire vetted software, AI, and cloud engineers. See how Arcvel checks skills and references, what comes in a shortlist, and which staffing models are available.',
  '/recruitment',
)

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: recruitmentFaqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
}

export default function Recruitment() {
  return (
    <SiteShell>
      <main className="solution-theme recruit-theme">
        <SplitHero
          title="Hire developers vetted by senior engineers."
          copy="Bring software developers, AI engineers, or cloud specialists into your team. They work in your tools and keep hours that overlap with yours."
          primary={{ label: 'Request engineers', href: '/contact?type=Hire%20developers' }}
          secondary={{ label: 'See how we verify', href: '#verification' }}
          trust={['Engineer-verified', 'Reference-checked', 'Replacement guarantee']}
        >
          <h2 className="recruitment-brief-title">From role brief to shortlist</h2>
          <ol className="contact-next recruitment-brief">
            <li><span aria-hidden="true">1</span><div><strong>Tell us what the role needs</strong><p>Share the skills, level, and hours that need to overlap.</p></div></li>
            <li><span aria-hidden="true">2</span><div><strong>Review a vetted shortlist</strong><p>Read each candidate’s assessment and reference summary.</p></div></li>
            <li><span aria-hidden="true">3</span><div><strong>Meet your candidates</strong><p>Use your interviews to focus on fit and the work ahead.</p></div></li>
          </ol>
        </SplitHero>

        <VerificationSection tinted />

        <SampleShortlist tinted={false} />

        <section id="staffing-models" className="section approach-section">
          <div className="shell">
            <SectionHeading title="Ways to hire" copy="One specialist for a sprint or a permanent lead for the next stage. Pick the model that fits your timeline and budget." />
            <div className="mt-12"><CardGrid items={recruitmentModels} /></div>
          </div>
        </section>

        <aside className="shell recruitment-careers" id="roles" aria-label="For job seekers">
          <div className="route-note">
            <div>
              <h2>Looking for a job at Arcvel?</h2>
              <p>Browse current openings and apply through Careers.</p>
            </div>
            <Link href="/careers" className="route-note-link">See open roles</Link>
          </div>
          <details className="recruitment-tracks">
            <summary>Explore early-career hiring tracks</summary>
            <PositionBoard items={recruitmentPositions} />
          </details>
        </aside>

        <section id="faq" className="section shell">
          <SectionHeading title="Common questions about hiring" />
          <Faq items={recruitmentFaqs} />
        </section>

        <CTA title="Tell us who you need to hire." copy="Share the role and the skills that matter. We will come back with a shortlist of vetted engineers." action={{ label: 'Request engineers', href: '/contact?type=Hire%20developers' }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </main>
    </SiteShell>
  )
}
