// Client projects, shown on the Work page and (a few) on the homepage. All
// entries are client work; client names stay private.
export type Project = {
  proposed?: boolean
  // URL of the case study page: /work/[slug]
  slug: string
  focus: string
  title: string
  category: string
  sector: string
  problem: string
  solution: string
  // The outcome. Swap in a measured number (e.g. "+22% conversion") once the client signs off on sharing it.
  result: string
  highlights?: string[]
  technology: string
  // Proof, shown on the Work page only when filled in. Use only numbers and
  // words the client has approved for publication; never estimates.
  // metric: { value: '+22%', label: 'mobile conversion, 90 days after launch' }
  metric?: { value: string; label: string }
  // quote: { text: '…', by: 'Head of E-commerce, skincare brand' }
  quote?: { text: string; by: string }
}

export const projects: Project[] = [
  {
    slug: 'shopify-store-clothing-brand',
    focus: 'Mobile commerce · Merchandising · Performance',
    title: 'Shopify Store for a Clothing Brand',
    category: 'D2C',
    sector: 'Apparel · Shopify',
    problem: 'A slow theme and unclear sizing across a large catalogue.',
    solution: 'A custom Shopify theme built for fit, speed, and easy merchandising.',
    result: 'Higher mobile conversion and fewer size-related returns, on a store the team now runs without a developer.',
    highlights: ['Colour swatches and size guides', 'Faster mobile pages and quicker checkout', 'Sections the team edits without a developer'],
    technology: 'Shopify · Liquid · JavaScript',
  },
  {
    slug: 'headless-shopify-strapi-skincare',
    focus: 'Headless commerce · Editorial content · Product bundles',
    title: 'Headless Shopify + Strapi for a Skincare Brand',
    category: 'D2C',
    sector: 'Skincare · Headless',
    problem: 'A theme that couldn’t carry ingredient and routine content.',
    solution: 'A Next.js storefront: Shopify for commerce, Strapi for content.',
    result: 'Higher conversion and larger orders, with routine and ingredient content that sells the product.',
    highlights: ['Ingredient and routine pages in Strapi', 'Bundles and cross-sells to lift order value', 'Fast, statically generated pages'],
    technology: 'Next.js · Shopify · Strapi',
  },
  {
    slug: 'retail-operations-integration',
    focus: 'Inventory sync · Order routing · Reconciliation',
    title: 'Retail Operations Integration',
    category: 'D2C',
    sector: 'Omnichannel retail',
    problem: 'Stock and orders drifting across store, ERP, and POS.',
    solution: 'Near real-time sync with one source of truth per record.',
    result: 'Store, ERP, and POS agree on stock and orders, ending oversells and manual reconciliation.',
    highlights: ['Inventory and order sync', 'Alerts for failed syncs', 'Reconciliation reports'],
    technology: 'Node.js · Webhooks · PostgreSQL · AWS',
  },
  {
    slug: 'ai-operations-platform',
    focus: 'Document intake · Workflow automation · Human review',
    title: 'AI Operations Platform',
    category: 'AI & Automation',
    sector: 'Operations · AI agents',
    problem: 'Ops teams losing hours to repetitive triage, data entry, and follow-ups.',
    solution: 'AI agents that handle the routine steps and hand edge cases to a person.',
    result: 'Routine triage and data entry run on their own, giving the ops team hours back every week.',
    highlights: ['Email and document intake with data extraction', 'Agents that act through your existing tools', 'Human review for higher-risk actions'],
    technology: 'LLMs · RAG · Python · APIs',
  },
  {
    slug: 'fashion-logistics-crm',
    proposed: true,
    focus: 'Wholesale assortments · Reverse logistics · Retailer reorders',
    title: 'Logistics-integrated CRM for a fashion brand',
    category: 'CRM',
    sector: 'Fashion · Wholesale and D2C',
    problem: 'Assortment orders, samples, courier exceptions, and customer history are split across tools.',
    solution: 'A proposed CRM connecting apparel inventory, wholesale ordering, support, and courier events.',
    result: 'One place to book size-and-colour assortments, track samples, and handle exchanges across wholesale and D2C.',
    highlights: ['Live stock reservations by size and colour', 'Sample tracking and a courier-connected exchange desk', 'Retailer reordering and WhatsApp follow-ups'],
    technology: 'Warehouse ERP · Courier APIs · WhatsApp Business',
  },
  {
    slug: 'multi-restaurant-ordering-platform',
    focus: 'Order consolidation · Menu sync · Outlet reporting',
    title: 'Ordering Platform for a Multi-Restaurant Chain',
    category: 'Food & Hospitality',
    sector: 'Restaurants · Food delivery',
    problem: 'Delivery-app orders on separate tablets, with menus out of sync across outlets.',
    solution: 'One ordering platform that brings every channel into a single kitchen flow.',
    result: 'Every channel lands in one kitchen queue, with fewer missed orders and menus in sync across outlets.',
    highlights: ['Food delivery platform orders merged into one queue', 'Central menu, pricing, and stock per outlet', 'Sales and order reporting by outlet'],
    technology: 'Next.js · Node.js · PostgreSQL · Webhooks',
  },
]
