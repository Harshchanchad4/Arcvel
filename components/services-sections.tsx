import Link from 'next/link'
import type { ServiceDetail } from '@/lib/site-data'

// /services: one row per service without its own solution page. Each row says
// when to pick it, what it covers, how it applies to D2C brands, and what you end up with.
export function ServiceDetails({ items }: { items: ServiceDetail[] }) {
  return (
    <ol className="svc-detail-list">
      {items.map((s, i) => (
        <li key={s.id} id={s.id} className="svc-detail reveal">
          <div className="svc-detail-head">
            <span className="svc-detail-num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p className="svc-detail-when"><span>Choose this when</span>{s.when}</p>
          </div>
          <div className="svc-detail-body">
            <p>{s.copy}</p>
            <ul>{s.points.map(p => <li key={p}>{p}</li>)}</ul>
            <div className="svc-detail-d2c">
              <Link href="/d2c" className="svc-detail-d2c-label">For D2C &amp; e-commerce brands</Link>
              <p>{s.d2c}</p>
            </div>
            <p className="svc-detail-also">
              <span>Also for</span>
              {s.alsoFor.map((f, j) => <span key={f.href}>{j > 0 && ', '}<Link href={f.href}>{f.label}</Link></span>)}
            </p>
            <p className="svc-detail-outcome">{s.outcome}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
