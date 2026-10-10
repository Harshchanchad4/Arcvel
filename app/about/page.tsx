import { CTA, PhotoBand, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { processSteps } from '@/lib/site-data'
import { pageMetadata } from '@/lib/metadata'
import { images } from '@/lib/images'

export const metadata = pageMetadata('About Us: AI-Native Engineering Company', 'Arcvel is an AI-native engineering company with deep D2C experience—building custom software and embedding engineers in product teams worldwide.', '/about')

export default function About() {
  return (
    <SiteShell>
      <main>
        <SplitHero watermark
          eyebrow="ABOUT ARCVEL"
          title="An AI-native engineering company, built for custom work."
          copy="Arcvel is a team of AI-native engineers with deep D2C experience. We take on custom software projects end to end—and our engineers also join product teams at companies around the world."
          primary={{ label: 'Start a Project', href: '/contact' }}
          secondary={{ label: 'See our method', href: '#method' }}
          trust={['Senior-only team', 'Direct communication', 'Full ownership']}
        >
          <p className="svc-panel-label">Arcvel at a glance</p>
          <div className="svc-stats">
            <div className="svc-stat"><strong>6</strong><span>Disciplines under one roof</span></div>
            <div className="svc-stat"><strong>0</strong><span>Junior bench</span></div>
            <div className="svc-stat"><strong>Global</strong><span>US &amp; EU-friendly hours</span></div>
            <div className="svc-stat"><strong>Day 1</strong><span>Ownership</span></div>
          </div>
        </SplitHero>

        <section id="who-we-are" className="section shell">
          <SectionHeading eyebrow="WHO WE ARE" title="Senior engineers who work AI-native." copy="Our engineers span frontend, backend, mobile, AI, data, and DevOps—and use AI throughout the work to research, prototype, review, and test faster, without giving up engineering judgment. D2C commerce is where we go deepest; custom builds are what we love most." />
          <PhotoBand image={images.teamPlanning} className="mt-12" />
        </section>

        <section id="method" className="section approach-section">
          <div className="shell">
            <SectionHeading eyebrow="THE ARCVEL METHOD" title="Five stages of software delivery. One accountable team." />
            <div className="detail-sections process-detail mt-12">
              {processSteps.map(([n, title, copy]) => (
                <article key={n}><span className="process-number">{n}</span><div><h3>{title}</h3><p>{copy}</p></div></article>
              ))}
            </div>
          </div>
        </section>

        <section id="communication" className="section shell">
          <SectionHeading eyebrow="OUR COMMUNICATION STANDARD" title="No surprises. No black boxes." copy="Clear, consistent communication is part of how we deliver software—so you always know where your project stands." />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[['Clear milestones', 'Defined project milestones so you always know what ships next.'], ['Direct communication', 'Talk directly to the engineers building your software.'], ['Proactive risk reporting', 'We flag technical risks early, before they affect your timeline.'], ['Regular demos', 'See working software in regular demos, not just status updates.'], ['Written decisions', 'Key technical decisions documented in writing for full traceability.'], ['Transparent progress', 'Track real progress with honest, visible project updates.']].map(([title, copy]) => (
              <article className="profile-card" key={title}><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </section>

        <CTA />
      </main>
    </SiteShell>
  )
}
