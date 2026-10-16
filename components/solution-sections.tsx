import Image from 'next/image'
import Link from 'next/link'
import { Check, Loader, Clock } from 'lucide-react'
import type { Artifact, SolutionExample } from '@/lib/solutions'

// Example builds: photo, industry, the problem, what we built, and the stack.
export function SolutionExamples({ items }: { items: SolutionExample[] }) {
  return (
    <div className="sol-examples">
      {items.map(ex => (
        <article key={ex.title} className="sol-example reveal">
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
        </article>
      ))}
    </div>
  )
}

// A worked example: numbered steps beside a small illustration of the result.
export function SolutionWalkthrough({ title, copy, steps, artifact }: { title: string; copy: string; steps: [string, string][]; artifact: Artifact }) {
  return (
    <div className="sol-walk">
      <div>
        <h2>{title}</h2>
        <p className="sol-walk-copy">{copy}</p>
        <ol className="sol-walk-steps">
          {steps.map(([t, c], i) => (
            <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{t}</h3><p>{c}</p></div></li>
          ))}
        </ol>
      </div>
      <ArtifactView artifact={artifact} />
    </div>
  )
}

function ArtifactView({ artifact: a }: { artifact: Artifact }) {
  if (a.kind === 'phone') {
    return (
      <figure className="sol-art sol-art-phone" aria-label={`Example screen: ${a.title}`}>
        <div className="sol-phone">
          <div className="sol-phone-notch" />
          <p className="sol-phone-push"><strong>Back in stock</strong>The item you wanted is available again.</p>
          <div className="sol-phone-product" />
          <h3>{a.title.replace(/^Back in stock: /, '')}</h3>
          <dl>{a.rows.map(r => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>
          <span className="sol-phone-cta">{a.cta}</span>
        </div>
      </figure>
    )
  }
  return (
    <figure className={`sol-art sol-art-${a.kind}`} aria-label={`Example: ${a.title}`}>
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
    </figure>
  )
}

// How an engagement runs, phase by phase.
export function SolutionProcess({ items }: { items: [string, string, string][] }) {
  return (
    <ol className="sol-process">
      {items.map(([phase, title, copy]) => (
        <li key={title} className="reveal">
          <span>{phase}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </li>
      ))}
    </ol>
  )
}
