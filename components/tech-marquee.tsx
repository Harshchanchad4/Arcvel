// Homepage strip of the tools we build with, as two rows scrolling in opposite directions.
// Pure CSS: each row's list is rendered twice and slides by half its width, so the loop is seamless.
// The copy is hidden from assistive tech; reduced-motion users get a still, wrapped list.
type Tech = [name: string, icon: string]

const rows: Tech[][] = [
  [['Shopify', 'shopify'], ['Next.js', 'nextdotjs'], ['React', 'react'], ['TypeScript', 'typescript'], ['Node.js', 'nodedotjs'], ['Strapi', 'strapi'], ['GraphQL', 'graphql'], ['Tailwind CSS', 'tailwindcss'], ['Vercel', 'vercel'], ['Flutter', 'flutter'], ['Swift', 'swift'], ['Kotlin', 'kotlin']],
  [['Anthropic', 'anthropic'], ['LangChain', 'langchain'], ['Hugging Face', 'huggingface'], ['PyTorch', 'pytorch'], ['Python', 'python'], ['FastAPI', 'fastapi'], ['PostgreSQL', 'postgresql'], ['Redis', 'redis'], ['AWS', 'aws'], ['Google Cloud', 'googlecloud'], ['Docker', 'docker'], ['Kubernetes', 'kubernetes'], ['Terraform', 'terraform']],
]

function Row({ items, reverse }: { items: Tech[]; reverse?: boolean }) {
  const list = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {items.map(([name, icon]) => (
        <li key={name}>
          {/* eslint-disable-next-line @next/next/no-img-element -- small static SVGs, nothing for the optimizer to do */}
          <img src={`/tech/${icon}.svg`} alt="" width={22} height={22} loading="lazy" decoding="async" />
          {name}
        </li>
      ))}
    </ul>
  )
  return <div className={`tm-row${reverse ? ' is-reverse' : ''}`}><div className="tm-track">{list()}{list(true)}</div></div>
}

export function TechMarquee() {
  return (
    <section className="tm" aria-label="Technologies we build with" data-header-surface="dark">
      <p className="tm-label shell">Built with the tools your team already trusts</p>
      {rows.map((items, i) => <Row key={i} items={items} reverse={i % 2 === 1} />)}
    </section>
  )
}
