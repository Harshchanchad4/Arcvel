import Link from 'next/link'
import type { IndustryEcosystemData } from '@/lib/industry-ecosystems'

function ToolBadge({ name, icon }: { name: string; icon?: string }) {
  if (icon) {
    const src = icon.startsWith('/') ? icon : `/tech/${icon}.svg`
    return (
      <span className="ind-eco-icon" aria-hidden="true">
        <img src={src} alt="" width={28} height={28} loading="lazy" />
      </span>
    )
  }

  const initials = name
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

  return (
    <span className="ind-eco-badge" aria-hidden="true">
      {initials}
    </span>
  )
}

export function IndustryEcosystem({
  id = 'ecosystem',
  data,
}: {
  id?: string
  data: IndustryEcosystemData
}) {
  return (
    <section className="ind-eco-section" id={id} aria-labelledby={`${id}-title`}>
      <div className="shell">
        <header className="ind-eco-head">
          <h2 id={`${id}-title`}>{data.title}</h2>
          <p>{data.copy}</p>
        </header>

        <ul
          className="ind-eco-grid"
          data-count={data.tools.length}
          aria-label="Ecosystem platforms and integrations"
        >
          {data.tools.map((tool) => (
            <li className="ind-eco-card" key={tool.name}>
              <ToolBadge name={tool.name} icon={tool.icon} />
              <div className="ind-eco-meta">
                <strong className="ind-eco-name">{tool.name}</strong>
                <span className="ind-eco-cat">{tool.category}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="home-ecosystem-connect">
          <p>
            <strong>Already have a stack?</strong> We design and integrate around the platforms your team uses today.
          </p>
          <Link href="/contact">Discuss your integrations</Link>
        </div>
      </div>
    </section>
  )
}
