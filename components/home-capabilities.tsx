import Image from 'next/image'
import Link from 'next/link'
import { serviceImages } from '@/lib/images'

export type HomeCapability = { name: string; title: string; copy: string; examples: string[]; href: string; cta: string; visual?: 'manufacturing-journey' | 'customer-journey' }

// One row per service, photo and text alternating sides. On phones the photo sits on top.
export function HomeCapabilities({ items }: { items: HomeCapability[] }) {
  return (
    <div className="hcap">
      {items.map((s, i) => {
        const image = serviceImages[s.href]
        return (
          <article key={s.name} className="hcap-row">
            <div className="hcap-media">{s.visual ? <div className="hcap-journey" role="img" aria-label={s.visual === 'customer-journey' ? 'A connected journey from storefront to CRM, service, and retention' : 'A buyer moves from finding a product to reviewing specifications, sending an enquiry, and receiving a quote'}>
              <p>{s.visual === 'customer-journey' ? 'One customer journey, connected across teams' : 'From product discovery to a qualified enquiry'}</p>
              <ol>{(s.visual === 'customer-journey' ? ['Storefront', 'Customer record', 'Service context', 'Retention'] : ['Find the right product', 'Review specifications', 'Send an enquiry', 'Continue to a quote']).map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong></li>)}</ol>
            </div> : image && <Image src={image.src} alt={image.alt} fill sizes="(max-width: 860px) 100vw, 560px" />}</div>
            <div className="hcap-body">
              <p className="hcap-name"><span>{String(i + 1).padStart(2, '0')}</span>{s.name}</p>
              <h3>{s.title}</h3>
              <p className="hcap-copy">{s.copy}</p>
              <p className="hcap-label">What that can include</p>
              <ul className="hcap-examples">{s.examples.map(e => <li key={e}>{e}</li>)}</ul>
              <Link href={s.href} className="hcap-link">{s.cta}</Link>
            </div>
          </article>
        )
      })}
    </div>
  )
}
