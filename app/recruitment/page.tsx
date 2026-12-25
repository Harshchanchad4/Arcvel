import Link from 'next/link'
import { CTA, CardGrid, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { Faq } from '@/components/faq'
import { SampleShortlist, VerificationSection } from '@/components/hiring-trust'
import { PositionBoard } from '@/components/position-board'
import { recruitmentFaqs, recruitmentModels, recruitmentPositions } from '@/lib/site-data'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata(
  'Hire Dedicated Developers & AI Engineers',
  'Hire vetted software, AI, and cloud engineers who join your team, work in your tools, and keep hours that overlap yours. Shortlists in days.',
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
          eyebrow="HIRE DEVELOPERS"
          title="Hire dedicated developers, vetted by engineers before you meet them."
          copy="Experienced software, AI, and cloud engineers who join your team, work in your tools and process, and keep hours that overlap with yours."
          primary={{ label: 'Request engineers', href: '/contact' }}
          secondary={{ label: 'See how we verify', href: '#verification' }}
          trust={['Engineer-verified', 'Reference-checked', 'Replacement guarantee']}
        />

        <section id="roles" className="section shell">
          <SectionHeading title="Positions we are hiring for" copy="Early-career technical roles, from freshers to 3 years of experience. Hover or tap a role to see the responsibilities and skills." />
          <div className="route-note">
            <div>
              <p className="route-note-kicker">For current openings</p>
              <p>These are early-career hiring tracks. Looking for arcvel&apos;s live team openings? See the Careers page.</p>
            </div>
            <Link href="/careers" className="route-note-link">See Careers <span aria-hidden="true">↗</span></Link>
          </div>
          <PositionBoard items={recruitmentPositions} />
          <p className="pos-note"><strong>How to apply</strong>Apply through <a href="https://www.linkedin.com/company/arcvel-ai-labs/" target="_blank" rel="noopener noreferrer">LinkedIn</a> or email your CV and portfolio to <a href="mailto:business@arcvel.tech">business@arcvel.tech</a> with the role in the subject line.</p>
        </section>

        <VerificationSection tinted />

        <SampleShortlist tinted={false} />

        <section id="staffing-models" className="section approach-section">
          <div className="shell">
            <SectionHeading title="Ways to hire" copy="One specialist for a sprint or a permanent lead for the next stage. Pick the model that fits your timeline and budget." />
            <div className="mt-12"><CardGrid items={recruitmentModels} /></div>
          </div>
        </section>

        <section id="faq" className="section shell">
          <SectionHeading title="Common questions about hiring" />
          <Faq items={recruitmentFaqs} />
        </section>

        <CTA title="Tell us who you need to hire." copy="Share the role and the skills that matter. We will come back with a shortlist of vetted engineers." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </main>
    </SiteShell>
  )
}
