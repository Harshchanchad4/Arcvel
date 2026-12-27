import Image from 'next/image'
import Link from 'next/link'
import type { SiteImage } from '@/lib/images'

export function AboutAnimatedSections({
  intro,
  method,
  standards,
  images,
}: {
  intro: [string, string][]
  method: { title: string; copy: string }[]
  standards: [string, string][]
  images: {
    saas: SiteImage
    teamPlanning: SiteImage
    engineersPairing: SiteImage
    teamCafe: SiteImage
  }
}) {
  return (
    <>
      <section className="about-banner" aria-labelledby="about-intro-title">
        <div className="about-intro shell">
          <div className="about-intro-grid">
            <div className="about-intro-copy">
              <p className="about-intro-eyebrow">About arcvel</p>
              <h1 id="about-intro-title">Senior engineers for D2C and product teams.</h1>
              <p className="about-intro-lead">
                arcvel designs, builds, and runs Shopify storefronts, AI agents, and web platforms. The people doing the work are senior and use AI tools throughout.
              </p>
              <div className="about-intro-cta">
                <Link href="/contact" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">
                  Start a project
                </Link>
                <Link href="#method" className="button-secondary inline-flex min-h-12 items-center rounded-sm px-5 py-3">
                  How we work
                </Link>
              </div>
            </div>

            <figure className="about-intro-photo">
              <Image src={images.saas.src} alt={images.saas.alt} fill priority sizes="(max-width: 900px) 100vw, 640px" />
            </figure>
          </div>

          <ul className="about-intro-facts" aria-label="How clients work with us">
            {intro.map(([title, copy]) => (
              <li key={title}>
                <h2>{title}</h2>
                <p>{copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="who-we-are" className="shell about-who" aria-label="Our team and expertise">
        <div className="about-who-col">
          <h2>Who we are</h2>
          <p className="about-who-copy">
            A senior team covering frontend, backend, mobile, AI, data, and DevOps. Clients hand us whole projects or add our engineers to their teams, and you talk to the people doing the work.
          </p>
          <figure className="about-who-photo">
            <Image src={images.teamPlanning.src} alt={images.teamPlanning.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 600px" />
          </figure>
        </div>

        <div className="about-who-col about-who-col--offset">
          <h2>Where we go deep</h2>
          <p className="about-who-copy">
            Our commerce work spans Shopify, Fynd, and headless storefronts. We connect the buying journey to the systems behind it, from checkout and customer records to service and retention.
          </p>
          <figure className="about-who-photo">
            <Image src={images.engineersPairing.src} alt={images.engineersPairing.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 600px" />
          </figure>
        </div>
      </section>

      <section id="method" className="about-method">
        <div className="shell">
          <div className="about-method-head">
            <h2>How we work</h2>
            <p>
              We agree on the outcome and scope before the build. During delivery, you see working software and get a clear record of the decisions.
            </p>
          </div>

          <ol className="about-method-list" aria-label="How we work, seven steps">
            {method.map(({ title, copy }, i) => (
              <li key={title}>
                <span className="about-method-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="communication" className="shell about-values">
        <div className="about-values-panel">
          <div className="about-values-side">
            <h2>What you can expect during delivery</h2>
            <p>Every project runs on a small team of senior engineers who own the result, and who never leave you guessing.</p>
            <Link href="/careers" className="button-secondary about-values-cta inline-flex min-h-12 items-center rounded-sm px-5 py-3">
              Explore careers
            </Link>
            <div className="about-values-photo">
              <Image src={images.teamCafe.src} alt={images.teamCafe.alt} fill sizes="(max-width: 900px) 100vw, 440px" />
            </div>
          </div>

          <ul className="about-values-list">
            {standards.map(([title, copy]) => (
              <li key={title}>
                  <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
