'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, ClipboardCheck, Code2, Mail, Rocket, SendHorizontal } from 'lucide-react'
import { HomeDifferentiators, type Differentiator } from '@/components/home-differentiators'

// How a project runs, as four tabs on a progress rail inside one dark panel.
// Only the active step's phone screen is shown. The rail advances by itself
// while the panel is on screen, until someone picks a step. The phone screens
// are decorative; the step text says the same thing.
type Stage = { title: string; short: string; copy: string; gets: string[]; screen: ReactNode }

const stages: Stage[] = [
  {
    title: 'Talk to an engineer',
    short: 'Talk',
    gets: ['A reply within one business day', 'An engineer on the first call', 'An honest answer on fit'],
    copy: 'Share what you need. An engineer, not a salesperson, replies within one business day.',
    screen: <>
      <p className="hf-screen-top">New message <span>To: Arcvel</span></p>
      <div className="hf-sheet">
        <span className="hf-icon"><Mail /></span>
        <strong>We&apos;ve got your brief.</strong>
        <small>An engineer will reply within <em>one business day</em>.</small>
        <span className="hf-time">Just now</span>
      </div>
      <p className="hf-input"><span>Type a message…</span><SendHorizontal /></p>
    </>,
  },
  {
    title: 'Get a written plan',
    short: 'Plan',
    gets: ['Scope and team', 'Timeline and milestones', 'A cost range before you commit'],
    copy: 'Scope, team, timeline, and a cost range, in writing, before you commit to anything.',
    screen: <>
      <p className="hf-screen-top">Your plan is <br />ready to review</p>
      <div className="hf-sheet">
        <span className="hf-icon"><ClipboardCheck /></span>
        <ul className="hf-checks">{['Scope', 'Team', 'Timeline', 'Cost range'].map(x => <li key={x}><Check />{x}</li>)}</ul>
      </div>
      <p className="hf-btn">Review plan</p>
    </>,
  },
  {
    title: 'Build in short cycles',
    short: 'Build',
    gets: ['A demo every week or two', 'Changes agreed before they are built', 'Work you can see in your own tools'],
    copy: 'Working software every week or two, in your Slack, Jira, and GitHub, with updates you can act on.',
    screen: <>
      <p className="hf-screen-top">Sprint 3 <br />demo is ready</p>
      <div className="hf-sheet">
        <span className="hf-icon"><Code2 /></span>
        <span className="hf-progress"><i /></span>
        <ul className="hf-tasks">
          <li><span>Checkout redesign</span><b className="is-done">Done</b></li>
          <li><span>Search filters</span><b className="is-review">Review</b></li>
          <li><span>Loyalty widget</span><b>Building</b></li>
        </ul>
      </div>
      <p className="hf-btn">Open demo</p>
    </>,
  },
  {
    title: 'Launch and support',
    short: 'Launch',
    gets: ['A monitored release', 'Clean handover and documentation', 'Ongoing support as you grow'],
    copy: 'A monitored release and a clean handover, then ongoing support as you grow.',
    screen: <>
      <p className="hf-screen-top">You&apos;re live. <br />We&apos;re watching.</p>
      <div className="hf-sheet">
        <span className="hf-icon"><Rocket /></span>
        <svg className="hf-chart" viewBox="0 0 120 40" aria-hidden="true"><polyline points="0,32 15,28 30,30 45,22 60,24 75,15 90,17 105,9 120,6" /></svg>
        <ul className="hf-tasks">
          <li><span>Release</span><b className="is-done">Passed</b></li>
          <li><span>Monitoring</span><b className="is-done">On</b></li>
        </ul>
      </div>
      <p className="hf-btn">View dashboard</p>
    </>,
  },
]

const STEP_MS = 6000

export function HomeFlow({ promises }: { promises: Differentiator[] }) {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [inView, setInView] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setAuto(false); return }
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const pick = (i: number) => { setAuto(false); setActive(i) }
  const stage = stages[active]

  return (
    <div className="hf" ref={root} data-auto={auto && inView ? '' : undefined}>
      <div className="hf-rail" role="tablist" aria-label="Project stages">
        {stages.map((s, i) => (
          <button key={s.title} type="button" role="tab" id={`hf-tab-${i}`} aria-controls="hf-panel" aria-selected={i === active}
            className="hf-tab" data-state={i < active ? 'done' : i === active ? 'active' : undefined} onClick={() => pick(i)}>
            <span className="hf-tab-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="hf-tab-name">{s.short}</span>
            {/* Progress fill. Its animation ending is what moves the rail on. */}
            <i key={`${i}-${active}`} onAnimationEnd={() => i === active && setActive((active + 1) % stages.length)} style={{ animationDuration: `${STEP_MS}ms` }} />
          </button>
        ))}
      </div>

      <div className="hf-stage" id="hf-panel" role="tabpanel" aria-labelledby={`hf-tab-${active}`}>
        <div key={active} className="hf-text">
          <p className="hf-step">Step {String(active + 1).padStart(2, '0')} of {String(stages.length).padStart(2, '0')}</p>
          <h3>{stage.title}</h3>
          <p className="hf-copy">{stage.copy}</p>
          <p className="hf-gets-label">What you get</p>
          <ul className="hf-gets">{stage.gets.map(g => <li key={g}><Check aria-hidden="true" />{g}</li>)}</ul>
        </div>
        <div className="hf-device" aria-hidden="true">
          <div key={active} className="hf-phone">
            <div className="hf-screen">
              <p className="hf-status"><span>9:41</span><i /></p>
              {stage.screen}
            </div>
          </div>
        </div>
      </div>

      <HomeDifferentiators items={promises} />
    </div>
  )
}
