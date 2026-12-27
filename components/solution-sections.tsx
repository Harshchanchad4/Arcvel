'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Check, Loader, Clock } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import type { Artifact, SolutionExample } from '@/lib/solutions'

const EASE = [0.16, 1, 0.3, 1] as const

function makeContainerVariants(stagger: number, delay = 0.04): Variants {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  }
}

function makeItemVariants(y: number, duration: number, reduce: boolean | null): Variants {
  return {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0.2 : duration,
        ease: EASE,
      },
    },
  }
}

// Example builds: photo, industry, the problem, what we built, and the stack.
export function SolutionExamples({ items }: { items: SolutionExample[] }) {
  const reduce = useReducedMotion()
  const container = makeContainerVariants(reduce ? 0 : 0.09)
  const card = makeItemVariants(20, 0.55, reduce)

  return (
    <motion.div
      className="sol-examples"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {items.map(ex => (
        <motion.article
          key={ex.title}
          className="sol-example"
          variants={card}
          whileHover={reduce ? undefined : { y: -4, transition: { duration: 0.25, ease: EASE } }}
        >
          <figure className="sol-example-photo">
            <Image src={ex.image.src} alt={ex.image.alt} fill sizes="(max-width: 900px) 100vw, 400px" />
            <figcaption>{ex.industry}</figcaption>
          </figure>
          <div className="sol-example-body">
            <h3>{ex.title}</h3>
            <p className="sol-example-problem"><span>The problem</span>{ex.problem}</p>
            <p className="sol-example-label">What we build</p>
            <ul className="sol-example-built">{ex.built.map(b => <li key={b}><Check aria-hidden="true" />{b}</li>)}</ul>
            <ul className="sol-example-stack" aria-label="Stack">{ex.stack.map(t => <li key={t}>{t}</li>)}</ul>
            {ex.link && <Link href={ex.link.href} className="card-link">{ex.link.label}</Link>}
          </div>
        </motion.article>
      ))}
    </motion.div>
  )
}

// A worked example: numbered steps beside a small illustration of the result.
export function SolutionWalkthrough({ title, copy, steps, artifact }: { title: string; copy: string; steps: [string, string][]; artifact: Artifact }) {
  const reduce = useReducedMotion()
  const container = makeContainerVariants(reduce ? 0 : 0.1)
  const block = makeItemVariants(18, 0.55, reduce)
  const stepsContainer = makeContainerVariants(reduce ? 0 : 0.07, 0.08)
  const stepItem = makeItemVariants(14, 0.45, reduce)

  return (
    <motion.div
      className="sol-walk"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
    >
      <motion.div variants={block}>
        <h2>{title}</h2>
        <p className="sol-walk-copy">{copy}</p>
        <motion.ol className="sol-walk-steps" variants={stepsContainer}>
          {steps.map(([t, c], i) => (
            <motion.li
              key={t}
              variants={stepItem}
              whileHover={reduce ? undefined : { x: 4, transition: { duration: 0.2, ease: EASE } }}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{t}</h3><p>{c}</p></div>
            </motion.li>
          ))}
        </motion.ol>
      </motion.div>
      <ArtifactView artifact={artifact} variants={block} reduce={reduce} />
    </motion.div>
  )
}

function ArtifactView({ artifact: a, variants, reduce }: { artifact: Artifact; variants: Variants; reduce: boolean | null }) {
  const hover = reduce ? undefined : { y: -3, transition: { duration: 0.25, ease: EASE } }

  if (a.kind === 'phone') {
    return (
      <motion.figure
        className="sol-art sol-art-phone"
        aria-label={`Example screen: ${a.title}`}
        variants={variants}
        whileHover={hover}
      >
        <div className="sol-phone">
          <div className="sol-phone-notch" />
          <p className="sol-phone-push"><strong>Back in stock</strong>The item you wanted is available again.</p>
          <div className="sol-phone-product" />
          <h3>{a.title.replace(/^Back in stock: /, '')}</h3>
          <dl>{a.rows.map(r => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>
          <span className="sol-phone-cta">{a.cta}</span>
        </div>
      </motion.figure>
    )
  }
  return (
    <motion.figure
      className={`sol-art sol-art-${a.kind}`}
      aria-label={`Example: ${a.title}`}
      variants={variants}
      whileHover={hover}
    >
      <figcaption className="sol-art-bar"><i /><i /><i /><span>{a.title}</span></figcaption>
      {a.kind === 'chat' && (
        <ul className="sol-chat">
          {a.messages.map((m, i) => <li key={i} className={`sol-chat-${m.from}`}>{m.text}</li>)}
        </ul>
      )}
      {a.kind === 'code' && <pre className="sol-code"><code>{a.lines.join('\n')}</code></pre>}
      {a.kind === 'log' && (
        <ul className="sol-log">
          {a.lines.map(l => (
            <li key={l.text} className={`sol-log-${l.status}`}>
              {l.status === 'ok' ? <Check aria-hidden="true" /> : l.status === 'run' ? <Loader aria-hidden="true" /> : <Clock aria-hidden="true" />}
              {l.text}
            </li>
          ))}
        </ul>
      )}
    </motion.figure>
  )
}

// How an engagement runs, phase by phase.
export function SolutionProcess({ items }: { items: [string, string, string][] }) {
  const reduce = useReducedMotion()
  const container = makeContainerVariants(reduce ? 0 : 0.09)
  const step = makeItemVariants(18, 0.5, reduce)

  return (
    <motion.ol
      className="sol-process"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {items.map(([phase, title, copy]) => (
        <motion.li
          key={title}
          variants={step}
          whileHover={reduce ? undefined : { y: -3, transition: { duration: 0.25, ease: EASE } }}
        >
          <span>{phase}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </motion.li>
      ))}
    </motion.ol>
  )
}
