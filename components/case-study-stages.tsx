'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, ChevronRight } from 'lucide-react'
import { caseStudyStages, type CaseStudy } from '@/lib/case-studies'
import type { Project } from '@/lib/work'

const ease = [0.16, 1, 0.3, 1] as const

function StageHead({ index, title, team, handoff }: { index: number; title: string; team: string; handoff: string }) {
  return (
    <header className="cs-stage-head">
      <p>{String(index + 1).padStart(2, '0')} · {caseStudyStages[index].name}</p>
      <h2>{title}</h2>
      <div className="cs-stage-meta">
        <span><strong>Owner:</strong> {team}</span>
        <span><strong>Handoff:</strong> {handoff}</span>
      </div>
    </header>
  )
}

export function DiscoveryStage({ data }: { data: CaseStudy['discovery'] }) {
  const [focus, setFocus] = useState<'all' | 'opportunities' | 'pain'>('all')
  const reduce = useReducedMotion()

  return (
    <motion.section
      id="discovery"
      className="cs-stage"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease }}
    >
      <StageHead index={0} title={data.headline} team={data.team} handoff={data.handoff} />
      <p className="cs-lede">{data.summary}</p>

      <div className="cs-filter-row" role="group" aria-label="Filter discovery findings">
        {[
          ['all', 'All findings'],
          ['opportunities', `Opportunities (${data.opportunities.length})`],
          ['pain', `Bottlenecks (${data.painPoints.length})`],
        ].map(([key, label]) => {
          const active = focus === key
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              className={`cs-filter-pill${active ? ' is-active' : ''}`}
              onClick={() => setFocus(key as 'all' | 'opportunities' | 'pain')}
            >
              {active && <motion.span layoutId="disc-pill" className="cs-filter-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span>{label}</span>
            </button>
          )
        })}
      </div>

      <div className="cs-cols">
        <div>
          {(focus === 'all' || focus === 'opportunities') && (
            <motion.div layout={!reduce}>
              <h3>Where we could help</h3>
              <ul className="cs-checks">
                {data.opportunities.map(o => (
                  <li key={o}><Check aria-hidden="true" />{o}</li>
                ))}
              </ul>
            </motion.div>
          )}
          {(focus === 'all' || focus === 'pain') && (
            <motion.div layout={!reduce}>
              <h3>Pain points uncovered</h3>
              <ul className="cs-dashes">
                {data.painPoints.map(p => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>
        <div>
          <h3>Business constraints</h3>
          <ul className="cs-dashes">
            {data.constraints.map(c => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
    </motion.section>
  )
}

export function ScopeStage({ data }: { data: CaseStudy['scopeGathering'] }) {
  const defaultIdx = Math.max(0, data.options.findIndex(o => o.recommended))
  const [selectedOption, setSelectedOption] = useState(defaultIdx)
  const reduce = useReducedMotion()
  const activeOpt = data.options[selectedOption] ?? data.options[0]

  return (
    <motion.section
      id="scope-gathering"
      className="cs-stage"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease }}
    >
      <StageHead index={1} title={data.headline} team={data.team} handoff={data.handoff} />
      <p className="cs-lede">{data.summary}</p>

      <h3>Options we weighed <span className="cs-hint">(click to compare)</span></h3>
      <ul className="cs-options cs-options-interactive">
        {data.options.map((o, idx) => {
          const isSelected = selectedOption === idx
          return (
            <li key={o.name} data-recommended={o.recommended ? '' : undefined} data-selected={isSelected ? '' : undefined}>
              <button type="button" onClick={() => setSelectedOption(idx)} aria-pressed={isSelected}>
                {isSelected && (
                  <motion.span
                    layoutId="scope-opt-outline"
                    className="cs-option-ring"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <div className="cs-option-top">
                  {o.recommended ? <span className="cs-badge">Recommended</span> : <span className="cs-badge is-alt">Alternative</span>}
                  <ChevronRight className="cs-option-arrow size-4" aria-hidden="true" />
                </div>
                <strong>{o.name}</strong>
                <p>{o.why}</p>
              </button>
            </li>
          )
        })}
      </ul>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeOpt.name}
          className="cs-option-verdict"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease }}
        >
          <span>{activeOpt.recommended ? 'Negotiated verdict' : 'Why we passed'}</span>
          <strong>{activeOpt.name}:</strong> {activeOpt.why}
        </motion.div>
      </AnimatePresence>

      <div className="cs-cols">
        <div>
          <h3>Agreed scope for phase 1</h3>
          <ul className="cs-checks">{data.agreedScope.map(a => <li key={a}><Check aria-hidden="true" />{a}</li>)}</ul>
        </div>
        <div>
          <h3>Held for later phases</h3>
          <ul className="cs-dashes">{data.heldForLater.map(h => <li key={h}>{h}</li>)}</ul>
        </div>
      </div>
    </motion.section>
  )
}

export function SolutioningStage({ data }: { data: CaseStudy['solutioningTeam'] }) {
  const [activeLayer, setActiveLayer] = useState(0)
  const reduce = useReducedMotion()
  const [layerName, layerDetail] = data.architecture[activeLayer] ?? data.architecture[0]

  return (
    <motion.section
      id="solutioning-team"
      className="cs-stage"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease }}
    >
      <StageHead index={2} title={data.headline} team={data.team} handoff={data.handoff} />
      <p className="cs-lede">{data.summary}</p>

      <h3>Interactive system blueprint <span className="cs-hint">(inspect each layer)</span></h3>
      <div className="cs-arch-explorer">
        <div className="cs-arch-list" role="tablist" aria-label="Architecture layers">
          {data.architecture.map(([layer], idx) => {
            const isActive = idx === activeLayer
            return (
              <button
                key={layer}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={isActive ? 'is-active' : undefined}
                onClick={() => setActiveLayer(idx)}
              >
                {isActive && (
                  <motion.span
                    layoutId="arch-active-bar"
                    className="cs-arch-bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="cs-arch-num">{String(idx + 1).padStart(2, '0')}</span>
                <span className="cs-arch-name">{layer}</span>
                <ChevronRight className="size-4 cs-arch-arrow" aria-hidden="true" />
              </button>
            )
          })}
        </div>

        <div className="cs-arch-stage" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div
              key={layerName}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease }}
            >
              <span className="cs-arch-tag">Layer {String(activeLayer + 1).padStart(2, '0')} of {String(data.architecture.length).padStart(2, '0')}</span>
              <h4>{layerName}</h4>
              <p>{layerDetail}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <h3>Architectural decisions</h3>
      <dl className="cs-decisions">
        {data.decisions.map(([decision, rationale]) => (
          <div key={decision}>
            <dt>{decision}</dt>
            <dd>{rationale}</dd>
          </div>
        ))}
      </dl>
    </motion.section>
  )
}

export function DevStage({ data }: { data: CaseStudy['devTeam'] }) {
  const [activeBuild, setActiveBuild] = useState(0)
  const reduce = useReducedMotion()

  return (
    <motion.section
      id="dev-team"
      className="cs-stage"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease }}
    >
      <StageHead index={3} title={data.headline} team={data.team} handoff={data.handoff} />
      <p className="cs-lede">{data.summary}</p>

      <h3>How the dev team moved fast</h3>
      <ul className="cs-checks">{data.velocityPractices.map(v => <li key={v}><Check aria-hidden="true" />{v}</li>)}</ul>

      <h3>Every scoped requirement, and what we built</h3>
      <div className="cs-build-cards">
        {data.delivered.map(([need, solution], idx) => {
          const isActive = activeBuild === idx
          return (
            <button
              key={need}
              type="button"
              className={`cs-build-card${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveBuild(idx)}
              aria-pressed={isActive}
            >
              {isActive && (
                <motion.span
                  layoutId="dev-build-mark"
                  className="cs-build-mark"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <span className="cs-build-num">{String(idx + 1).padStart(2, '0')}</span>
              <span className="cs-build-need">{need}</span>
              <span className="cs-build-sol">{solution}</span>
            </button>
          )
        })}
      </div>
    </motion.section>
  )
}

export function DevOpsStage({ data, project }: { data: CaseStudy['devopsTeam']; project: Project }) {
  const stepsRef = useRef<HTMLOListElement>(null)
  const [reached, setReached] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = stepsRef.current
    if (!el) return
    if (reduce) {
      setReached(data.launchSteps.length - 1)
      return
    }
    const timers: number[] = []
    const io = new IntersectionObserver(([entry], obs) => {
      if (!entry.isIntersecting) return
      obs.disconnect()
      data.launchSteps.forEach((_, i) => {
        timers.push(window.setTimeout(() => setReached(i), 150 + i * 380))
      })
    }, { threshold: 0.25 })
    io.observe(el)
    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [data.launchSteps, reduce])

  return (
    <motion.section
      id="devops-team"
      className="cs-stage"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease }}
    >
      <StageHead index={4} title={data.headline} team={data.team} handoff={data.handoff} />
      <p className="cs-lede">{data.summary}</p>

      <h3>Live infrastructure &amp; site ownership</h3>
      <dl className="cs-arch">
        {data.infraOwnership.map(([area, detail]) => (
          <div key={area}>
            <dt>{area}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>

      <h3>Launch &amp; handover sequence</h3>
      <ol className="cs-steps cs-steps-animated" ref={stepsRef}>
        {data.launchSteps.map((s, idx) => (
          <li key={s} className={idx <= reached ? 'is-on' : undefined}>
            <span>{s}</span>
          </li>
        ))}
      </ol>

      <div className="cs-outcome-box">
        <p className="cs-outcome-label">Live site outcome</p>
        {project.metric && <p className="work-metric"><strong>{project.metric.value}</strong> {project.metric.label}</p>}
        <p className="cs-result">{project.result}</p>
        <p className="cs-lede">{data.outcomeSummary}</p>
        <ul className="cs-checks">{data.changes.map(c => <li key={c}><Check aria-hidden="true" />{c}</li>)}</ul>
        {project.quote && (
          <figure className="work-quote">
            <blockquote>“{project.quote.text}”</blockquote>
            <figcaption>{project.quote.by}</figcaption>
          </figure>
        )}
      </div>
    </motion.section>
  )
}

export function TechPartnerStage({ data }: { data: CaseStudy['techPartner'] }) {
  const [activePillar, setActivePillar] = useState(0)
  const reduce = useReducedMotion()

  return (
    <motion.section
      id="tech-partner"
      className="cs-stage"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease }}
    >
      <StageHead index={5} title={data.headline} team={data.team} handoff={data.handoff} />
      <p className="cs-lede">{data.summary}</p>

      <h3>Ongoing maintenance &amp; sole tech partner scope</h3>
      <div className="cs-partner-grid">
        {data.retainerScope.map(([area, detail], idx) => {
          const isActive = activePillar === idx
          return (
            <button
              key={area}
              type="button"
              className={`cs-partner-card${isActive ? ' is-active' : ''}`}
              onClick={() => setActivePillar(idx)}
              aria-pressed={isActive}
            >
              {isActive && (
                <motion.span
                  layoutId="partner-card-ring"
                  className="cs-partner-ring"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              <span className="cs-partner-num">{String(idx + 1).padStart(2, '0')}</span>
              <strong>{area}</strong>
              <p>{detail}</p>
            </button>
          )
        })}
      </div>

      <h3>What continuous partnership looks like</h3>
      <ul className="cs-checks">{data.continuousCare.map(c => <li key={c}><Check aria-hidden="true" />{c}</li>)}</ul>
    </motion.section>
  )
}
