'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { caseStudies, caseStudyStages } from '@/lib/case-studies'
import { workImages } from '@/lib/images'
import type { Project } from '@/lib/work'

const stageKeyMap = {
  discovery: 'discovery',
  'scope-gathering': 'scopeGathering',
  'solutioning-team': 'solutioningTeam',
  'dev-team': 'devTeam',
  'devops-team': 'devopsTeam',
  'tech-partner': 'techPartner',
} as const

function ProjectCard({ project }: { project: Project }) {
  const { slug, title, category, sector, problem, solution, result, highlights, technology, metric, quote } = project
  const story = caseStudies[slug]
  const [stageIdx, setStageIdx] = useState<number>(0)
  const reduce = useReducedMotion()

  const activeStageMeta = caseStudyStages[stageIdx]
  const activeStageData = story ? story[stageKeyMap[activeStageMeta.id]] : null

  return (
    <motion.article
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="work-row"
    >
      {story ? (
        <Link href={`/work/${slug}`} className="work-media" tabIndex={-1} aria-hidden="true">
          <Image src={workImages[title].src} alt="" fill sizes="(max-width: 900px) 100vw, 560px" />
        </Link>
      ) : (
        <div className="work-media">
          <Image src={workImages[title].src} alt={workImages[title].alt} fill sizes="(max-width: 900px) 100vw, 560px" />
        </div>
      )}

      <div className="work-body">
        <p className="work-meta">{category} · {sector}</p>
        <h3>{story ? <Link href={`/work/${slug}`}>{title}</Link> : title}</h3>
        {metric && <p className="work-metric"><strong>{metric.value}</strong> {metric.label}</p>}
        <p className="work-result">{result}</p>

        <dl className="work-details">
          <div><dt>The challenge</dt><dd>{problem}</dd></div>
          <div>
            <dt>What we built</dt>
            <dd>
              {solution}
              {highlights && <ul>{highlights.map(h => <li key={h}>{h}</li>)}</ul>}
            </dd>
          </div>
        </dl>

        {story && activeStageData && (
          <div className="work-cycle-preview">
            <div className="work-cycle-tabs" role="tablist" aria-label={`Preview delivery stages for ${title}`}>
              {caseStudyStages.map((st, i) => (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={stageIdx === i}
                  className={stageIdx === i ? 'is-active' : undefined}
                  onClick={() => setStageIdx(i)}
                >
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {st.name}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStageMeta.id}
                className="work-cycle-card"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="work-cycle-card-top">
                  <span>{activeStageData.team}</span>
                  <Link href={`/work/${slug}#${activeStageMeta.id}`}>
                    Jump to stage <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <strong>{activeStageData.headline}</strong>
                <p>Handoff: {activeStageData.handoff}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {quote && (
          <figure className="work-quote">
            <blockquote>“{quote.text}”</blockquote>
            <figcaption>{quote.by}</figcaption>
          </figure>
        )}

        <ul className="work-stack" aria-label="Technology">
          {technology.split(' · ').map(t => <li key={t}>{t}</li>)}
        </ul>

        {story && (
          <Link href={`/work/${slug}`} className="card-link work-read">
            Explore full interactive case study
          </Link>
        )}
      </div>
    </motion.article>
  )
}

export function WorkShowcase({ projects }: { projects: Project[] }) {
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]
  const [selected, setSelected] = useState('All')
  const reduce = useReducedMotion()

  const filtered = selected === 'All' ? projects : projects.filter(p => p.category === selected)

  return (
    <div>
      <div className="work-filters" role="group" aria-label="Filter projects by category">
        {categories.map(cat => {
          const isActive = selected === cat
          const count = cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isActive}
              className={`work-filter-pill${isActive ? ' is-active' : ''}`}
              onClick={() => setSelected(cat)}
            >
              {isActive && (
                <motion.span
                  layoutId="work-filter-bg"
                  className="work-filter-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span>{cat} <em>{count}</em></span>
            </button>
          )
        })}
      </div>

      <motion.div layout={!reduce} className="work-list">
        <AnimatePresence mode="popLayout">
          {filtered.map(project => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
