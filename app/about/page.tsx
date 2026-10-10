import { CTA, PhotoBand, SectionHeading, SiteShell } from '@/components/site'
import { SplitHero } from '@/components/motion-sections'
import { pageMetadata } from '@/lib/metadata'
import { images } from '@/lib/images'

export const metadata = pageMetadata('About Arcvel: Senior Software & AI Engineering Team', 'Arcvel is a senior engineering team building Shopify storefronts, AI agents, and web platforms for D2C brands and product companies, as projects or as engineers who join your team.', '/about')

// How every engagement runs, from first call to after launch.
const method = [
  { title: 'Understand', copy: 'We start with the business problem and the numbers it affects, not the tech stack.' },
  { title: 'Plan', copy: 'You get the architecture, team, timeline, and cost range in writing.' },
  { title: 'Build', copy: 'Short cycles with working software you can try, demoed every week or two.' },
  { title: 'Ship', copy: 'Tested, documented, deployed, and handed over so your team can run it.' },
  { title: 'Improve', copy: 'After launch we measure real usage and fix what matters most next.' },
]

const standards = [
  ['Clear milestones', 'You always know what ships next and when.'],
  ['Direct line to engineers', 'You talk to the people writing the code, not a go-between.'],
  ['Risks raised early', 'We flag technical risks before they affect your timeline.'],
  ['Regular demos', 'Working software you can click through, not slide decks.'],
  ['Decisions in writing', 'Key technical choices are documented so nothing gets lost.'],
  ['Honest progress', 'Updates say what is done, what is late, and why.'],
]

export default function About() {
  return (
    <SiteShell>
      <main>
        <SplitHero
          eyebrow="ABOUT ARCVEL"
          title="A senior engineering team for D2C brands and product companies."
          copy="Arcvel builds Shopify storefronts, AI agents, and web platforms. Clients hand us whole projects, or add our engineers to their own teams. Either way, the people doing the work are senior and use AI tools throughout."
          primary={{ label: 'Start a project', href: '/contact' }}
          secondary={{ label: 'How we work', href: '#method' }}
        />

        <section id="who-we-are" className="section shell">
          <SectionHeading title="Who we are" copy="Our engineers cover frontend, backend, mobile, AI, data, and DevOps. We use AI to research, prototype, review, and test faster, and keep engineering judgment with people. E-commerce is where we go deepest." />
          <PhotoBand image={images.teamPlanning} className="mt-12" />
        </section>

        <section id="method" className="section home-process">
          <div className="shell">
            <SectionHeading title="How we work" copy="The same five steps on every project, whether it is a storefront, an AI agent, or a platform rebuild." />
            <ol className="home-steps home-steps-5">
              {method.map((st, i) => (
                <li key={st.title} className="reveal">
                  <span className="home-step-num">{i + 1}</span>
                  <h3>{st.title}</h3>
                  <p>{st.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="communication" className="section shell">
          <SectionHeading title="How we keep you informed" copy="Good engineering is only half the job. The other half is never leaving you guessing." />
          <div className="home-services">
            {standards.map(([title, copy]) => (
              <div className="home-service reveal" key={title}><h3>{title}</h3><p>{copy}</p></div>
            ))}
          </div>
        </section>

        <CTA />
      </main>
    </SiteShell>
  )
}
