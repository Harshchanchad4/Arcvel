import { CTA, CardGrid, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { Faq } from '@/components/faq'
import { SampleShortlist, VerificationSection } from '@/components/hiring-trust'
import { recruitmentFaqs, recruitmentModels, recruitmentRoles } from '@/lib/site-data'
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
      <main>
        <SplitHero
          eyebrow="HIRE DEVELOPERS"
          title="Hire dedicated developers, vetted by engineers before you meet them."
          copy="Experienced software, AI, and cloud engineers who join your team, work in your tools and process, and keep hours that overlap with yours."
          primary={{ label: 'Request engineers', href: '/contact' }}
          secondary={{ label: 'See how we verify', href: '#verification' }}
          trust={['Engineer-verified', 'Reference-checked', 'Replacement guarantee']}
        />

        <section id="roles" className="section shell">
          <SectionHeading title="Roles we hire for" copy="We only hire technical talent, so we go deep on the roles generalist recruiters struggle to fill." />
          <div className="tech-grid mt-12">
            {recruitmentRoles.map(([group, roles]) => (
              <div className="tech-group" key={group}>
                <p>{group}</p>
                <div>{roles.map(role => <span key={role}>{role}</span>)}</div>
              </div>
            ))}
          </div>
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
