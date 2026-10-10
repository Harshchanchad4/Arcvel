import { ContactForm } from '@/components/contact-form'
import { SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('Contact Us: D2C Store Audit, Hire Developers & Projects', 'Talk to Arcvel about growing your D2C brand, hiring engineer-vetted developers, or building AI and custom software. A senior engineer replies with a clear next step.', '/contact')

export default function Contact() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="CONTACT"
          title="Tell us what you're building, or who you need to hire."
          copy="Share the problem or the role. Running a D2C brand? Include your store URL. A senior engineer reads every message and replies within one business day."
          primary={{ label: 'Start the conversation', href: '#project-inquiry' }}
          secondary={{ label: 'Email us directly', href: 'mailto:business@arcvel.tech?subject=Project%20Inquiry' }}
          trust={['Reply within 1 business day', 'Read by an engineer', 'No obligation']}
        >
          <p className="svc-panel-label">What happens next</p>
          <ol className="contact-next">
            <li><span>1</span><div><strong>We reply</strong><p>Within one business day, from an engineer.</p></div></li>
            <li><span>2</span><div><strong>Short call</strong><p>15 minutes to understand the problem.</p></div></li>
            <li><span>3</span><div><strong>Written plan</strong><p>Scope, team, and cost range, before you commit.</p></div></li>
          </ol>
        </SplitHero>

        <section id="project-inquiry" className="section shell">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <h2 className="text-balance text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">Tell us about your project.</h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">The more context you share, the more useful our first reply will be. Everything except your name, email, and the problem is optional—fill in what's relevant.</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
    </SiteShell>
  )
}
