import Image from 'next/image'
import { categoryImages } from '@/lib/images'

export type HomeCategory = { name: string; need: string; builds: string[] }

// D2C categories as photo cards. A row of four on desktop, a swipeable strip on phones.
export function HomeCategories({ categories }: { categories: HomeCategory[] }) {
  return (
    <ul className="hc-grid">
      {categories.map(c => {
        const image = categoryImages[c.name]
        return (
          <li key={c.name} className="hc-card">
            <div className="hc-media">{image && <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 78vw, (max-width: 1100px) 45vw, 300px" />}</div>
            <h3>{c.name}</h3>
            <p className="hc-need">{c.need}</p>
            <ul className="hc-builds">{c.builds.map(b => <li key={b}>{b}</li>)}</ul>
          </li>
        )
      })}
    </ul>
  )
}
