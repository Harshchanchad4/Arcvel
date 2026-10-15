import type { TechItem } from '@/lib/site-data'

// Badge letters for tools without a logo file: initials, or the first two characters.
const initials = (name: string) => (name.match(/\b[A-Za-z]/g) ?? [name[0]]).slice(0, 2).join('').toUpperCase()

// One row per group: the group name on the left, logo chips wrapping on the right.
export function TechLogos({ groups }: { groups: { group: string; items: TechItem[] }[] }) {
  return (
    <div className="tl">
      {groups.map(({ group, items }) => (
        <div key={group} className="tl-row">
          <h3>{group}</h3>
          <ul>
            {items.map(t => (
              <li key={t.name} className="tl-chip">
                {t.icon
                  // eslint-disable-next-line @next/next/no-img-element -- small static SVGs, nothing for the optimizer to do
                  ? <img src={`/tech/${t.icon}.svg`} alt="" width={18} height={18} loading="lazy" decoding="async" />
                  : <span className="tl-badge" aria-hidden="true">{initials(t.name)}</span>}
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
