import Image from 'next/image'
import Link from 'next/link'
import { serviceImages } from '@/lib/images'

export type HomeCapability = { name: string; title: string; copy: string; examples: string[]; href: string; cta: string }

// One row per service, photo and text alternating sides. On phones the photo sits on top.
export function HomeCapabilities({ items }: { items: HomeCapability[] }) {
  return (
    <div className="hcap">
      {items.map((s, i) => {
        const image = serviceImages[s.href]
        return (
          <article key={s.name} className="hcap-row">
            <div className={`hcap-media hcap-media-${String(i + 1).padStart(2, '0')}`}>{image && <Image src={image.src} alt={image.alt} fill sizes="(max-width: 860px) 100vw, 560px" />}</div>
            <div className="hcap-body">
              <p className="hcap-name"><span>{String(i + 1).padStart(2, '0')}</span>{s.name}</p>
              <h3>{s.title}</h3>
              <p className="hcap-copy">{s.copy}</p>
              <p className="hcap-label">For a D2C brand, that means</p>
              <ul className="hcap-examples">{s.examples.map(e => <li key={e}>{e}</li>)}</ul>
              <Link href={s.href} className="hcap-link">{s.cta}</Link>
            </div>
          </article>
        )
      })}
    </div>
  )
}
