import type { ReactNode } from 'react'
import { Check, ClipboardCheck, Code2, Mail, Rocket, SendHorizontal } from 'lucide-react'

// How a project runs, one card per stage. Each card holds a phone showing what
// the client sees at that stage. The screens are decorative; the card text says it.
type Stage = { title: string; copy: string; screen: ReactNode }

const stages: Stage[] = [
  {
    title: 'Talk to an engineer',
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
    copy: 'Working software every week or two, with updates you can act on, not status noise.',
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

export function HomeFlow() {
  return (
    <ol className="hf">
      {stages.map((s, i) => (
        <li key={s.title} className="hf-card">
          <span className="hf-num">{String(i + 1).padStart(2, '0')}</span>
          <h3>{s.title}</h3>
          <p className="hf-copy">{s.copy}</p>
          <div className="hf-phone" aria-hidden="true">
            <div className="hf-screen">
              <p className="hf-status"><span>9:41</span><i /></p>
              {s.screen}
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}
