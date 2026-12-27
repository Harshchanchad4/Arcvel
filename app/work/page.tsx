import { SiteShell } from '@/components/site'
import { WorkAnimatedList } from '@/components/work-animated-list'
import { pageMetadata } from '@/lib/metadata'
import { workImages } from '@/lib/images'
import { projects } from '@/lib/work'
import { caseStudies } from '@/lib/case-studies'
import styles from './work.module.css'

export const metadata = pageMetadata('Software Development Case Studies & Work', 'Explore arcvel’s commerce, AI operations, and restaurant projects, plus a logistics-integrated fashion CRM concept.', '/work')

// D2C first; everything else keeps its authored order (stable sort).
const orderedProjects = [...projects].sort((a, b) => Number(b.category === 'D2C') - Number(a.category === 'D2C'))

export default function Work() {
  return (
    <SiteShell>
      <main className={styles.page}>
        <header className={`work-hero ${styles.intro}`} data-nav-hero>
          <div className="shell">
            <h1 id="work-title">Selected work</h1>
            <p>How we build Shopify storefronts, connect retail systems, and take routine work off operations teams.</p>
          </div>
        </header>
        <section id="work" className="shell" aria-labelledby="work-title">
          <WorkAnimatedList
            items={orderedProjects.map((p) => ({
              ...p,
              imageSrc: workImages[p.title].thumbnailSrc ?? workImages[p.title].src,
              imageAlt: workImages[p.title].alt,
              hasCaseStudy: Boolean(caseStudies[p.slug]),
            }))}
          />
        </section>
      </main>
    </SiteShell>
  )
}
