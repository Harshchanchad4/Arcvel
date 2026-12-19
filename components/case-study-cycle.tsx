'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Layers,
  Search,
  Server,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import { caseStudyStages, type CaseStudy } from '@/lib/case-studies'

const stageIcons: Record<(typeof caseStudyStages)[number]['id'], LucideIcon> = {
  discovery: Search,
  'scope-gathering': ClipboardCheck,
  'solutioning-team': Layers,
  'dev-team': Code2,
  'devops-team': Server,
  'tech-partner': ShieldCheck,
}

const STEP_MS = 6500

type StageCardTab = {
  label: string
  items: { title: string; detail?: string }[]
}

type StageView = {
  id: (typeof caseStudyStages)[number]['id']
  name: string
  cue: string
  team: string
  handoff: string
  headline: string
  summary: string
  views: [StageCardTab, StageCardTab]
}

function buildStageViews(story: CaseStudy): StageView[] {
  return [
    {
      id: 'discovery',
      name: caseStudyStages[0].name,
      cue: caseStudyStages[0].cue,
      team: story.discovery.team,
      handoff: story.discovery.handoff,
      headline: story.discovery.headline,
      summary: story.discovery.summary,
      views: [
        {
          label: 'Where we could help',
          items: story.discovery.opportunities.map(o => ({ title: o })),
        },
        {
          label: 'Bottlenecks found',
          items: story.discovery.painPoints.map(p => ({ title: p })),
        },
      ],
    },
    {
      id: 'scope-gathering',
      name: caseStudyStages[1].name,
      cue: caseStudyStages[1].cue,
      team: story.scopeGathering.team,
      handoff: story.scopeGathering.handoff,
      headline: story.scopeGathering.headline,
      summary: story.scopeGathering.summary,
      views: [
        {
          label: 'Agreed scope',
          items: story.scopeGathering.agreedScope.map(s => ({ title: s })),
        },
        {
          label: 'Options weighed',
          items: story.scopeGathering.options.map(o => ({
            title: o.recommended ? `${o.name} (Chosen)` : o.name,
            detail: o.why,
          })),
        },
      ],
    },
    {
      id: 'solutioning-team',
      name: caseStudyStages[2].name,
      cue: caseStudyStages[2].cue,
      team: story.solutioningTeam.team,
      handoff: story.solutioningTeam.handoff,
      headline: story.solutioningTeam.headline,
      summary: story.solutioningTeam.summary,
      views: [
        {
          label: 'Architecture blueprint',
          items: story.solutioningTeam.architecture.map(([layer, detail]) => ({ title: layer, detail })),
        },
        {
          label: 'Key decisions',
          items: story.solutioningTeam.decisions.map(([decision, rationale]) => ({ title: decision, detail: rationale })),
        },
      ],
    },
    {
      id: 'dev-team',
      name: caseStudyStages[3].name,
      cue: caseStudyStages[3].cue,
      team: story.devTeam.team,
      handoff: story.devTeam.handoff,
      headline: story.devTeam.headline,
      summary: story.devTeam.summary,
      views: [
        {
          label: 'Built & shipped',
          items: story.devTeam.delivered.map(([need, solution]) => ({ title: need, detail: solution })),
        },
        {
          label: 'How we shipped fast',
          items: story.devTeam.velocityPractices.map(v => ({ title: v })),
        },
      ],
    },
    {
      id: 'devops-team',
      name: caseStudyStages[4].name,
      cue: caseStudyStages[4].cue,
      team: story.devopsTeam.team,
      handoff: story.devopsTeam.handoff,
      headline: story.devopsTeam.headline,
      summary: story.devopsTeam.summary,
      views: [
        {
          label: 'Live site & infra',
          items: story.devopsTeam.infraOwnership.map(([area, detail]) => ({ title: area, detail })),
        },
        {
          label: 'Live outcome',
          items: story.devopsTeam.changes.map(c => ({ title: c })),
        },
      ],
    },
    {
      id: 'tech-partner',
      name: caseStudyStages[5].name,
      cue: caseStudyStages[5].cue,
      team: story.techPartner.team,
      handoff: story.techPartner.handoff,
      headline: story.techPartner.headline,
      summary: story.techPartner.summary,
      views: [
        {
          label: 'Maintenance & care',
          items: story.techPartner.retainerScope.map(([area, detail]) => ({ title: area, detail })),
        },
        {
          label: 'Sole tech partner',
          items: story.techPartner.continuousCare.map(c => ({ title: c })),
        },
      ],
    },
  ]
}

function StageVisual({ stageId, story, reduce }: { stageId: StageView['id']; story: CaseStudy; reduce: boolean | null }): ReactNode {
  const [archIdx, setArchIdx] = useState(0)

  if (stageId === 'discovery') {
    const pains = story.discovery.painPoints.length
    const opps = story.discovery.opportunities.length
    const rules = story.discovery.constraints.length
    return (
      <div className="cs-vis cs-vis-discovery" aria-hidden="true">
        <div className="cs-vis-node">
          <span>Friction signals</span>
          <strong>{pains} bottlenecks</strong>
        </div>
        <motion.span
          className="cs-vis-flow"
          animate={reduce ? undefined : { opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          →
        </motion.span>
        <div className="cs-vis-node is-accent">
          <span>Business focus</span>
          <strong>{opps} opportunities</strong>
        </div>
        <motion.span
          className="cs-vis-flow"
          animate={reduce ? undefined : { opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 2.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          →
        </motion.span>
        <div className="cs-vis-node">
          <span>Guardrails</span>
          <strong>{rules} constraints</strong>
        </div>
      </div>
    )
  }

  if (stageId === 'scope-gathering') {
    const chosen = story.scopeGathering.options.find(o => o.recommended) ?? story.scopeGathering.options[0]
    const total = story.scopeGathering.agreedScope.length + story.scopeGathering.heldForLater.length
    const pct = Math.round((story.scopeGathering.agreedScope.length / Math.max(total, 1)) * 100)
    return (
      <div className="cs-vis cs-vis-scope" aria-hidden="true">
        <div className="cs-vis-scope-head">
          <span>Chosen direction: <strong>{chosen.name}</strong></span>
          <span>{story.scopeGathering.agreedScope.length} in Phase 1 · {story.scopeGathering.heldForLater.length} deferred</span>
        </div>
        <div className="cs-vis-bar">
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>
    )
  }

  if (stageId === 'solutioning-team') {
    const layers = story.solutioningTeam.architecture
    const safeIdx = Math.min(archIdx, layers.length - 1)
    return (
      <div className="cs-vis cs-vis-arch">
        <div className="cs-vis-arch-nodes" role="group" aria-label="Interactive architecture layers preview">
          {layers.map(([layer], i) => (
            <button
              key={layer}
              type="button"
              className={safeIdx === i ? 'is-active' : undefined}
              onClick={() => setArchIdx(i)}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              {layer}
            </button>
          ))}
        </div>
        <p className="cs-vis-arch-detail">{layers[safeIdx][1]}</p>
      </div>
    )
  }

  if (stageId === 'dev-team') {
    const count = story.devTeam.delivered.length
    return (
      <div className="cs-vis cs-vis-dev" aria-hidden="true">
        <div className="cs-vis-dev-head">
          <span>Sprint execution</span>
          <strong>{count}/{count} modules shipped</strong>
        </div>
        <div className="cs-vis-bars">
          {story.devTeam.delivered.map(([need], i) => (
            <div key={need} className="cs-vis-dev-row">
              <span>{need}</span>
              <div>
                <motion.i
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (stageId === 'devops-team') {
    return (
      <div className="cs-vis cs-vis-devops" aria-hidden="true">
        <div className="cs-vis-devops-top">
          <span className="cs-vis-live-dot"><i /> Live production telemetry</span>
          <span>{story.devopsTeam.infraOwnership.length} infra safeguards active</span>
        </div>
        <svg className="cs-vis-spark" viewBox="0 0 240 48">
          <motion.path
            d="M 4 36 C 28 34, 40 26, 62 28 C 84 30, 96 18, 120 20 C 144 22, 160 12, 184 14 C 204 15, 220 9, 236 8"
            fill="none"
            stroke="#8fa6ff"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <div className="cs-vis-pipeline">
          {['CI Gates', 'Staging Parity', 'Zero-Downtime Cutover', 'Live Alerts'].map(step => (
            <span key={step}><Check className="size-3" /> {step}</span>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="cs-vis cs-vis-partner" aria-hidden="true">
      <div className="cs-vis-devops-top">
        <span className="cs-vis-live-dot"><i /> Sole tech partner · Ongoing care</span>
        <span>{story.techPartner.retainerScope.length} active pillars</span>
      </div>
      <div className="cs-vis-loop">
        {['Monitor', 'Maintain', 'Upgrade', 'Evolve'].map((step, i) => (
          <motion.span
            key={step}
            initial={reduce ? false : { opacity: 0.55 }}
            animate={reduce ? undefined : { opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.4, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {step}
          </motion.span>
        ))}
      </div>
    </div>
  )
}

export function CaseStudyCycle({ story, projectTitle }: { story: CaseStudy; projectTitle: string }) {
  const [active, setActive] = useState(0)
  const [subTab, setSubTab] = useState<0 | 1>(0)
  const [auto, setAuto] = useState(true)
  const [inView, setInView] = useState(false)
  const root = useRef<HTMLElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const reduce = useReducedMotion()
  const views = buildStageViews(story)
  const current = views[active]
  const nextStage = active < views.length - 1 ? views[active + 1] : null
  const ActiveIcon = stageIcons[current.id]
  const activePanel = current.views[subTab]

  useEffect(() => {
    if (reduce) {
      setAuto(false)
      return
    }
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  const selectStage = (index: number, moveFocus = false, stopAuto = true) => {
    if (stopAuto) setAuto(false)
    setActive(index)
    setSubTab(0)
    const tab = tabRefs.current[index]
    if (tab) {
      tab.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'nearest', block: 'nearest' })
      if (moveFocus) tab.focus()
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      selectStage((index + 1) % views.length, true)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      selectStage((index - 1 + views.length) % views.length, true)
    } else if (e.key === 'Home') {
      e.preventDefault()
      selectStage(0, true)
    } else if (e.key === 'End') {
      e.preventDefault()
      selectStage(views.length - 1, true)
    }
  }

  return (
    <section
      id="delivery-cycle"
      ref={root}
      className="shell cs-cycle-wrap"
      aria-label={`How we built ${projectTitle}`}
    >
      <div className="cs-cycle" data-auto={auto && inView ? '' : undefined}>
        <div className="cs-cycle-top">
          <div>
            <p className="cs-cycle-eyebrow">Interactive project cycle · 6 stages</p>
            <h2>How we build and stay on as sole tech partner.</h2>
          </div>
          <div className="cs-cycle-nav" aria-label="Cycle step controls">
            {!reduce && (
              <button
                type="button"
                className="cs-cycle-play"
                onClick={() => setAuto(a => !a)}
                aria-label={auto ? 'Pause walkthrough' : 'Play walkthrough'}
              >
                {auto ? (
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
                    <rect x="3" y="2.5" width="3.5" height="11" rx="1" fill="currentColor" />
                    <rect x="9.5" y="2.5" width="3.5" height="11" rx="1" fill="currentColor" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
                    <path d="M4 2.8v10.4L13 8 4 2.8z" fill="currentColor" />
                  </svg>
                )}
                <span>{auto ? 'Auto' : 'Paused'}</span>
              </button>
            )}
            <span className="cs-cycle-counter" aria-live="polite">
              {String(active + 1).padStart(2, '0')} / {String(views.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => selectStage(Math.max(0, active - 1))}
              disabled={active === 0}
              aria-label="Previous stage"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => selectStage(Math.min(views.length - 1, active + 1))}
              disabled={active === views.length - 1}
              aria-label="Next stage"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="cs-cycle-rail" role="tablist" aria-label="Delivery stages">
          {views.map((stage, i) => {
            const Icon = stageIcons[stage.id]
            const isSelected = i === active
            const isDone = i < active
            return (
              <button
                key={stage.id}
                ref={el => { tabRefs.current[i] = el }}
                type="button"
                role="tab"
                id={`cycle-tab-${stage.id}`}
                aria-controls={`cycle-panel-${stage.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                data-state={isDone ? 'done' : isSelected ? 'active' : undefined}
                className="cs-cycle-tab"
                onClick={() => selectStage(i)}
                onKeyDown={e => handleKeyDown(e, i)}
              >
                <span className="cs-cycle-tab-head">
                  <span className="cs-cycle-tab-num">{String(i + 1).padStart(2, '0')}</span>
                  <Icon className="cs-cycle-tab-icon" aria-hidden="true" />
                </span>
                <strong>{stage.name}</strong>
                <small>{stage.cue}</small>
                <i
                  key={`${i}-${active}-${auto && inView ? 'auto' : 'manual'}`}
                  aria-hidden="true"
                  style={auto && inView && isSelected ? { animationDuration: `${STEP_MS}ms` } : undefined}
                  onAnimationEnd={() => {
                    if (auto && inView && isSelected) {
                      setActive((active + 1) % views.length)
                      setSubTab(0)
                    }
                  }}
                />
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            id={`cycle-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`cycle-tab-${current.id}`}
            className="cs-cycle-panel"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduce ? 0.15 : 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="cs-cycle-story">
              <div className="cs-cycle-badges">
                <span className="cs-cycle-team">
                  <ActiveIcon className="size-3.5" aria-hidden="true" />
                  {current.team}
                </span>
                <span className="cs-cycle-note">{story.engagementNote}</span>
              </div>

              <h3>{current.headline}</h3>
              <p className="cs-cycle-summary">{current.summary}</p>

              <div className="cs-cycle-handoff">
                <div>
                  <span className="cs-cycle-handoff-label">
                    {nextStage ? `Handed to ${nextStage.name}` : 'Long-term partnership'}
                  </span>
                  <strong>{current.handoff}</strong>
                </div>
                {nextStage ? (
                  <button
                    type="button"
                    className="cs-cycle-next"
                    onClick={() => selectStage(active + 1)}
                  >
                    Next: {nextStage.name}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="cs-cycle-next"
                    onClick={() => selectStage(0)}
                  >
                    Replay cycle
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="cs-cycle-links">
                <a href={`#${current.id}`} className="cs-cycle-jump">
                  Read full {current.name.toLowerCase()} details
                  <ArrowDown className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="cs-cycle-board">
              <StageVisual stageId={current.id} story={story} reduce={reduce} />

              <div className="cs-cycle-subtabs" role="group" aria-label="Stage breakdown view">
                {current.views.map((view, idx) => (
                  <button
                    key={view.label}
                    type="button"
                    aria-pressed={subTab === idx}
                    className={subTab === idx ? 'is-active' : undefined}
                    onClick={() => { setAuto(false); setSubTab(idx as 0 | 1) }}
                  >
                    {view.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={`${current.id}-${subTab}`}
                  className="cs-cycle-items"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: reduce ? 0.1 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  {activePanel.items.map(item => (
                    <li key={item.title}>
                      <Check className="cs-cycle-check" aria-hidden="true" />
                      <div>
                        <strong>{item.title}</strong>
                        {item.detail && <p>{item.detail}</p>}
                      </div>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
