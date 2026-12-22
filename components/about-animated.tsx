'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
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
      <section className="about-intro shell" aria-labelledby="about-intro-title">
        <div className="about-intro-grid">
          <motion.div
            className="about-intro-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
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
          </motion.div>

          <motion.figure
            className="about-intro-photo"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image src={images.saas.src} alt={images.saas.alt} fill priority sizes="(max-width: 900px) 100vw, 640px" />
          </motion.figure>
        </div>

        <ul className="about-intro-facts" aria-label="How clients work with us">
          {intro.map(([title, copy], i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h2>{title}</h2>
              <p>{copy}</p>
            </motion.li>
          ))}
        </ul>
      </section>

      <section id="who-we-are" className="shell about-who" aria-label="Who we are and why us">
        <motion.div
          className="about-who-col"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="about-who-eyebrow">Who we are</p>
          <h2>Who we are</h2>
          <p className="about-who-copy">
            A senior team covering frontend, backend, mobile, AI, data, and DevOps. Clients hand us whole projects or add our engineers to their teams, and you talk to the people doing the work.
          </p>
          <figure className="about-who-photo">
            <Image src={images.teamPlanning.src} alt={images.teamPlanning.alt} fill sizes="(max-width: 900px) 50vw, 600px" />
          </figure>
        </motion.div>

        <motion.div
          className="about-who-col about-who-col--offset"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="about-who-eyebrow">Why us</p>
          <h2>Why us</h2>
          <p className="about-who-copy">
            E-commerce is our home ground: Shopify, Fynd, and custom headless commerce. We use AI for faster research, prototyping, review, and testing, while judgment stays with people.
          </p>
          <figure className="about-who-photo">
            <Image src={images.engineersPairing.src} alt={images.engineersPairing.alt} fill sizes="(max-width: 900px) 50vw, 600px" />
          </figure>
        </motion.div>
      </section>

      <section id="method" className="about-method">
        <div className="shell">
          <motion.div
            className="about-method-head"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2>How we work</h2>
            <p>
              No complicated playbooks or hidden processes. Seven steps we follow on every project, whether it is a storefront, an AI agent, or a platform rebuild.
            </p>
          </motion.div>

          <ol className="about-method-list" tabIndex={0} aria-label="How we work, seven steps">
            {method.map(({ title, copy }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="about-method-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section id="communication" className="shell about-values">
        <div className="about-values-panel">
          <motion.div
            className="about-values-side"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2>Small teams that ship work that matters.</h2>
            <p>Every project runs on a small team of senior engineers who own the result, and who never leave you guessing.</p>
            <Link href="/careers" className="button-secondary about-values-cta inline-flex min-h-12 items-center rounded-sm px-5 py-3">
              Join our team
            </Link>
            <div className="about-values-photo">
              <Image src={images.teamCafe.src} alt={images.teamCafe.alt} fill sizes="(max-width: 900px) 100vw, 440px" />
            </div>
          </motion.div>

          <ol className="about-values-list">
            {standards.map(([title, copy], i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
