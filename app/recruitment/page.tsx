import { CTA, CardGrid, PhotoBand, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { Faq } from '@/components/faq'
import { SampleShortlist, VerificationSection } from '@/components/hiring-trust'
import { recruitmentFaqs, recruitmentModels, recruitmentRoles } from '@/lib/site-data'
import { pageMetadata } from '@/lib/metadata'
import { images } from '@/lib/images'

export const metadata = pageMetadata(
  'Hire Vetted Developers | Tech Recruitment',
  'Hire engineer-vetted software, AI, and cloud developers. Get a verified shortlist in days for direct-hire, contract, and contract-to-hire roles.',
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
          title="Hire developers you can trust—verified by engineers before you meet them."
          copy="Built for HR and hiring teams. Every candidate on your shortlist has passed identity, skills, live-interview, and reference checks—and comes with a report you can read in minutes."
          primary={{ label: 'Request developers', href: '/contact' }}
          secondary={{ label: 'See how we verify', href: '#verification' }}
          trust={['Engineer-verified', 'Reference-checked', 'Replacement guarantee']}
        >
          <p className="svc-panel-label">Talent snapshot</p>
          <div className="svc-stats">
            <div className="svc-stat"><strong>2–4</strong><span>Weeks to fill a role</span></div>
            <div className="svc-stat"><strong>Days</strong><span>To a curated shortlist</span></div>
            <div className="svc-stat"><strong>EOR</strong><span>Payroll &amp; compliance handled</span></div>
            <div className="svc-stat"><strong>Backed</strong><span>Replacement guarantee</span></div>
          </div>
          <p className="svc-panel-flow">Calibrate <span>→</span> Source <span>→</span> Vet <span>→</span> Shortlist <span>→</span> Onboard</p>
        </SplitHero>

        <section id="roles" className="section shell">
          <PhotoBand image={images.engineersPairing} caption="Vetted by engineers, not keyword filters" className="mb-20" />
          <SectionHeading eyebrow="ROLES WE PLACE" title="Deep coverage across the technical org." copy="We focus on technology talent—so our network runs deep in exactly the roles hard to fill through generalist recruiters." />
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
            <SectionHeading eyebrow="STAFFING MODELS" title="Hire the way that fits the work—not the other way around." copy="Whether you need one specialist for a sprint or a permanent leader for the next stage, we match the engagement model to your risk, timeline, and budget." />
            <div className="mt-12"><CardGrid items={recruitmentModels} /></div>
          </div>
        </section>

        <section id="faq" className="section shell">
          <SectionHeading eyebrow="FAQ" title="Common questions about hiring through Arcvel Talent." />
          <Faq items={recruitmentFaqs} />
        </section>

        <CTA title="Have a role worth filling?" copy="Tell us who you need. We'll come back with a calibrated plan and a curated shortlist." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </main>
    </SiteShell>
  )
}
