import Link from 'next/link'

export const commerceTools = [
                { name: 'Shopify', icon: 'shopify', use: 'D2C storefronts and checkout' },
                { name: 'Next.js', icon: 'nextdotjs', use: 'Headless stores and customer portals' },
                { name: 'Strapi', icon: 'strapi', use: 'Product guides and editorial content' },
                { name: 'PostgreSQL', icon: 'postgresql', use: 'Customer, order and quote records' },
                { name: 'Anthropic', icon: 'anthropic', use: 'Catalogue answers and document intake' },
                { name: 'AWS', icon: 'aws', use: 'Hosting and background processing' },
              ]

export function PlatformEcosystem({ id, intro, tools }: {
  id: string
  intro: string
  tools: { name: string; use: string; icon?: string }[]
}) {
  return (
        <section className="home-ecosystem" id={id} aria-labelledby={id + "-title"}>
          <div className="shell">
            <header className="home-ecosystem-head">
              <h2 id={id + "-title"}>Platforms we build with</h2>
              <p>{intro}</p>
            </header>
            <ul className="home-ecosystem-grid" aria-label="arcvel technology ecosystem">
              {tools.map((tool) => (
                <li key={tool.name}>
                  {tool.icon ? <img src={`/tech/${tool.icon}.svg`} alt="" width={28} height={28} loading="lazy" /> : <span className="ecosystem-initial" aria-hidden="true">{tool.name[0]}</span>}
                  <div><strong>{tool.name}</strong><p>{tool.use}</p></div>
                </li>
              ))}
            </ul>
            <div className="home-ecosystem-connect">
              <p><strong>Already have a stack?</strong> We can plan around the systems your team uses today.</p>
              <Link href="/contact">Discuss your integrations</Link>
            </div>
          </div>
        </section>
  )
}
