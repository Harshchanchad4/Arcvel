import Link from 'next/link'
import { SiteShell } from '@/components/site'
import { HomeCapabilities, type HomeCapability } from '@/components/home-capabilities'
import { HomeIndustries } from '@/components/home-industries'
import { HomeFlow } from '@/components/home-flow'
import { HeroScrollShowcase } from '@/components/hero-scroll-showcase'
import type { Differentiator } from '@/components/home-differentiators'
import { HomeWork } from '@/components/home-work'
import { PlatformEcosystem, commerceTools } from '@/components/platform-ecosystem'

// The homepage leads with D2C commerce, then keeps the adjacent industries visible.
const capabilities: HomeCapability[] = [
  { name: 'Shopify storefronts', title: 'Help shoppers choose the right product.', copy: 'Storefronts built around your catalogue and buying journey.', examples: ['Fit and size guides', 'Product bundles'], href: '/d2c', cta: 'Explore Shopify storefronts' },
  { name: 'CRM development', title: 'Connect orders, service and follow-up.', copy: 'Give sales and support a shared customer history.', examples: ['Order and return history', 'Dealer enquiries'], href: '/industries/crm-development', cta: 'Explore CRM development' },
  { name: 'Custom AI', title: 'Answer routine questions from your own data.', copy: 'Build tools for your support and operations teams.', examples: ['Catalogue questions', 'Document intake'], href: '/solutions/ai-automation', cta: 'Explore custom AI' },
]



// Why teams pick us. Each title keys a photo in lib/images.ts.
// Shown along the bottom of the project-flow panel: what holds at every stage.
const differentiators: Differentiator[] = [
  { icon: 'senior', title: 'Senior engineers only', copy: 'No juniors, no account managers in between.' },
  { icon: 'd2c', title: 'We know D2C', copy: 'Shopify, Fynd, checkout, and the numbers you watch.' },
  { icon: 'team', title: 'One team, end to end', copy: 'Store, backend, apps, AI, and infrastructure.' },
  { icon: 'ai', title: 'AI in how we build', copy: 'Routine work moves faster; seniors take the hard parts.' },
]

export default function Home() {
  return (
    <SiteShell>
      <main className="home">
        <HeroScrollShowcase />

        <HomeWork />

        <section className="home-advisory" aria-labelledby="advisory-title">
          <div className="shell home-advisory-layout">
            <header>
              <h2 id="advisory-title">Where does the buying journey break down?</h2>
              <p>Three examples of what we’d investigate before recommending a build.</p>
            </header>
            <div>
              {[
                { area: 'Shopify storefront', problem: 'Shoppers hesitate at the size selector', inspect: 'Review mobile product pages and size-related returns to see where fit guidance is missing.', build: 'Put product-specific measurements beside the size selector so shoppers can choose without leaving the page.', journey: 'Product page → Fit guidance → Add to bag', href: '/d2c', label: 'Explore Shopify storefronts' },
                { area: 'CRM and retention', problem: 'Support starts from scratch on every exchange', inspect: 'Follow an exchange across Shopify, fulfilment and the support inbox. Note where agents look up the same information twice.', build: 'Bring order history and replacement status into the customer record so the next agent can pick up the conversation.', journey: 'Order → Customer record → Exchange follow-up', href: '/industries/crm-development', label: 'Explore CRM development' },
                { area: 'Manufacturing', problem: 'Quote requests arrive without specifications', inspect: 'Review recent enquiries with sales to find which dimensions, materials and quantities they have to chase.', build: 'Give each product family a tailored enquiry form that sends the required specifications to the quoting team.', journey: 'Product discovery → Specifications → Quote request', href: '/industries/crm-development', label: 'Explore manufacturing CRM' },
              ].map((item, index) => (
                <details key={item.area} name="arcvel-advisory" open={index === 0}>
                  <summary><span>{item.area}</span><strong>{item.problem}</strong></summary>
                  <div className="home-advisory-detail">
                    <dl>
                      <div><dt>What we’d check</dt><dd>{item.inspect}</dd></div>
                      <div><dt>What we’d build</dt><dd>{item.build}</dd></div>
                    </dl>
                    <p className="home-advisory-journey">{item.journey}</p>
                    <Link href={item.href}>{item.label}</Link>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="hw-section shell" id="capabilities">
          <HomeCapabilities items={capabilities} />
        </section>

        <section className="home-industries" id="industries">
          <div className="shell">
            <HomeIndustries head={
              <div className="hi-head">
                <p className="hi-eyebrow">/ D2C first, adjacent industries</p>
                <h2>Commerce is the starting point.</h2>
                <p>Most of our work starts with a storefront, customer record, or buying journey. We bring the same engineering judgment to manufacturing, travel, logistics, SaaS, and professional services.</p>
              </div>
            } />
          </div>
        </section>

        <section className="hw-section shell" data-header-surface="dark">
          <div className="hf-head">
            <h2>From first call to working software. <span>No surprises along the way.</span></h2>
            <p>You commit to nothing until you have a plan in writing. After that you see working software every week or two, and you always know what happens next.</p>
          </div>
          <HomeFlow promises={differentiators} />
        </section>

        <PlatformEcosystem id="ecosystem" tools={commerceTools} intro="From Shopify storefronts to the software behind them, we choose tools around what your team needs to deliver." />

        <section className="home-trust shell" aria-labelledby="trust-title">
          <div><p className="home-kicker">Independent signals</p><h2 id="trust-title">A senior team for work that has to hold up.</h2></div>
          <div className="home-trust-grid"><img src="/images/reviews/clutch.png" alt="Clutch review rating" /><img src="/images/reviews/google.png" alt="Google review rating" /><img src="/images/reviews/trustpilot.png" alt="Trustpilot review rating" /><span className="home-trust-badge">Shopify<br /><strong>storefront delivery</strong></span></div>
        </section>

      </main>
    </SiteShell>
  )
}
