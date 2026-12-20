// The long-form story behind each project in lib/work.ts, keyed by its slug.
// Five stages, in the order a project actually runs: discover → pitch → build →
// handover → outcome. Client names stay private. Keep outcomes qualitative
// unless the client has approved a number (that goes in `metric` in lib/work.ts).
export type CaseStudy = {
  seoTitle: string
  seoDescription: string
  discover: { summary: string; requirements: string[]; constraints: string[] }
  pitch: { summary: string; options: { name: string; recommended?: boolean; why: string }[]; agreed: string[] }
  // `delivered` pairs each client requirement with what we built for it.
  build: { summary: string; delivered: [need: string, solution: string][]; architecture: [layer: string, detail: string][] }
  handover: { summary: string; steps: string[] }
  outcome: { summary: string; changes: string[] }
}

export const stageNames = ['Discover', 'Pitch', 'Build', 'Handover', 'Outcome'] as const

export const caseStudies: Record<string, CaseStudy> = {
  'shopify-store-clothing-brand': {
    seoTitle: 'Shopify Store Redesign for a Clothing Brand: Case Study',
    seoDescription: 'How arcvel rebuilt a clothing brand’s Shopify store for speed, clear sizing, and easy merchandising, from requirements to launch.',
    discover: {
      summary: 'A growing apparel brand had outgrown its off-the-shelf theme. Most traffic came from mobile and social, pages were slow, and shoppers kept ordering two sizes and returning one.',
      requirements: [
        'Fast mobile pages that pass Core Web Vitals',
        'Size guidance that cuts size-related returns',
        'Colour swatches that switch images without reloading',
        'Collections and landing pages the team can build without a developer',
        'Smooth traffic from Instagram and Meta ads into product pages',
        'Reviews and user-generated photos on product pages',
      ],
      constraints: ['Stay on Shopify: the team knew it and the apps they relied on', 'No downtime during a live sales season', 'Keep existing URLs so search rankings carry over'],
    },
    pitch: {
      summary: 'We audited the store’s speed, apps, and analytics, then laid out the options with their trade-offs before recommending one.',
      options: [
        { name: 'Custom Shopify theme (Online Store 2.0)', recommended: true, why: 'The speed and flexibility the brand needed, with the Shopify admin the team already knew.' },
        { name: 'Headless storefront', why: 'More control, but more cost and upkeep than this catalogue needed today.' },
        { name: 'Tune the existing theme', why: 'Quick, but the slow pages came from the theme’s structure, so the gains would be small.' },
      ],
      agreed: ['A custom theme built on Shopify sections and blocks', 'Fewer apps, with native features in place of the heavy ones', 'A written scope, milestones, and cost range before work began'],
    },
    build: {
      summary: 'We built the theme section by section, measuring speed on real mid-range phones as we went.',
      delivered: [
        ['Fast mobile pages', 'Lean Liquid templates, responsive images, deferred scripts, and removed apps that were weighing pages down'],
        ['Fewer size returns', 'A size guide on every product with fit notes and a measurement chart per category'],
        ['Swatches that switch instantly', 'Variant swatches that swap gallery images and stock levels in place'],
        ['Pages the team can build', 'A library of sections and blocks for collections, campaigns, and lookbooks'],
        ['Social traffic that converts', 'Landing pages built for ad campaigns, with a quicker path to cart'],
        ['Reviews and UGC', 'Review and photo blocks that load after the main content, so they don’t slow the page'],
      ],
      architecture: [
        ['Platform', 'Shopify, Online Store 2.0'],
        ['Theme', 'Custom Liquid sections and blocks, vanilla JavaScript'],
        ['Performance', 'Responsive images, lazy loading, and only the scripts each page needs'],
        ['Analytics', 'GA4 and Meta events for product views, add to cart, and checkout'],
      ],
    },
    handover: {
      summary: 'We launched outside peak hours with redirects and tracking checked beforehand, then handed the store to the team.',
      steps: ['QA across phones, tablets, and desktop browsers', 'Every old URL mapped and checked before launch', 'Recorded walkthrough of every section and block', 'Two weeks of close monitoring after launch'],
    },
    outcome: {
      summary: 'The store is faster on mobile, sizing is clearer, and merchandising no longer waits on a developer.',
      changes: ['The team launches campaigns and collections on its own', 'Customers have clear size guidance before they buy', 'A lighter store with fewer apps to pay for and maintain'],
    },
  },

  'headless-shopify-strapi-skincare': {
    seoTitle: 'Headless Shopify + Strapi Storefront for a Skincare Brand: Case Study',
    seoDescription: 'How arcvel built a headless Next.js storefront for a skincare brand, with Shopify for commerce and Strapi for ingredient and routine content.',
    discover: {
      summary: 'A skincare brand sells through education: ingredients, skin types, and routines. Its theme could only show a product and a description, so that content lived in blog posts that didn’t lead to a sale.',
      requirements: [
        'Ingredient, skin-type, and routine pages that link straight to products',
        'Routine bundles and cross-sells to raise order value',
        'Very fast pages for search and paid traffic',
        'Product discovery: filter by concern, skin type, and ingredient',
        'Content the team edits without a developer',
        'Ready for AI search, with structured data on products and content',
      ],
      constraints: ['Keep Shopify checkout, payments, and apps', 'Carry over existing SEO rankings', 'Content team works in a CMS, not code'],
    },
    pitch: {
      summary: 'The content model was the hard part, so we designed it first and chose the stack to fit it.',
      options: [
        { name: 'Headless: Next.js + Shopify + Strapi', recommended: true, why: 'Shopify keeps commerce, Strapi holds structured content, and Next.js joins them into fast pages.' },
        { name: 'Shopify theme with metaobjects', why: 'Workable for simple content, but awkward for linked ingredients, concerns, and routines.' },
        { name: 'A full custom commerce stack', why: 'Would mean rebuilding checkout and payments that Shopify already handles well.' },
      ],
      agreed: ['A content model for ingredients, concerns, skin types, and routines', 'Shopify for products, cart, and checkout', 'Phased launch: catalogue first, then routines and bundles'],
    },
    build: {
      summary: 'Two systems, one storefront: Strapi for content and Shopify for commerce, joined in Next.js at build time.',
      delivered: [
        ['Content that sells', 'Ingredient and routine pages in Strapi, each linked to the products that contain or complete them'],
        ['Higher order value', 'Routine bundles and cross-sells driven by the same content model'],
        ['Very fast pages', 'Statically generated pages, refreshed when content or stock changes'],
        ['Product discovery', 'Filters by concern, skin type, and key ingredient across the catalogue'],
        ['Editing without developers', 'Strapi content types and reusable page sections with previews'],
        ['AI and search readiness', 'Product, FAQ, and breadcrumb structured data on every relevant page'],
      ],
      architecture: [
        ['Storefront', 'Next.js (App Router), statically generated with on-demand refresh'],
        ['Commerce', 'Shopify Storefront API for products, cart, and checkout'],
        ['Content', 'Strapi CMS for ingredients, concerns, routines, and page sections'],
        ['Sync', 'Shopify and Strapi webhooks that refresh only the pages affected'],
      ],
    },
    handover: {
      summary: 'We launched the new storefront in front of the existing Shopify checkout, so customers and orders carried on as before.',
      steps: ['Redirects for every old URL', 'Content migrated from blog posts into structured types', 'Training for the content team on Strapi', 'Architecture and runbook documentation'],
    },
    outcome: {
      summary: 'Education and buying now happen on the same page, and the content team publishes on its own.',
      changes: ['Routine and ingredient content leads straight to a purchase', 'Bundles and cross-sells are built into the browsing flow', 'Fast pages with structured data for search and AI answers'],
    },
  },

  'retail-operations-integration': {
    seoTitle: 'ERP, POS & Shopify Inventory Integration for Omnichannel Retail: Case Study',
    seoDescription: 'How arcvel connected an omnichannel retailer’s online store, ERP, and POS with near real-time inventory and order sync.',
    discover: {
      summary: 'An omnichannel retailer sold through an online store and physical shops. The store, ERP, and POS each had their own version of stock, and staff reconciled them by hand.',
      requirements: [
        'One source of truth for stock across store, ERP, and POS',
        'Near real-time inventory sync to stop overselling',
        'Online orders flowing into the ERP for fulfilment and accounting',
        'Support for buy online, pick up in store',
        'Alerts when a sync fails, not silent drift',
        'Reports that show what changed and why',
      ],
      constraints: ['The ERP and POS stay in place', 'Some systems only offer batch exports or rate-limited APIs', 'No interruption to trading while we connect them'],
    },
    pitch: {
      summary: 'We mapped every record that moved between systems and agreed which system owns each one.',
      options: [
        { name: 'Custom integration service with clear record ownership', recommended: true, why: 'Handles each system’s quirks and gives full visibility into every sync.' },
        { name: 'Off-the-shelf connector app', why: 'Quick to install, but couldn’t handle the ERP’s rules or show why a sync failed.' },
        { name: 'Nightly batch sync', why: 'Simple, but stock would still be wrong for most of the day.' },
      ],
      agreed: ['An ownership map: which system is the source of truth for each record', 'Event-driven sync where APIs allow, scheduled sync where they don’t', 'Monitoring and reconciliation from day one'],
    },
    build: {
      summary: 'A small integration service sits between the systems and moves every change through a queue that can be retried and audited.',
      delivered: [
        ['One source of truth', 'An ownership map enforced in code, so each system only writes the records it owns'],
        ['Stop overselling', 'Webhook-driven stock updates, with scheduled catch-up for systems without events'],
        ['Orders into the ERP', 'Online orders pushed to the ERP with status updates flowing back to the store'],
        ['Pick up in store', 'Store-level stock shown online and reserved when an order is placed'],
        ['No silent drift', 'Retries with backoff, a dead-letter queue, and alerts when something fails'],
        ['Visibility', 'Daily reconciliation reports comparing stock and orders across systems'],
      ],
      architecture: [
        ['Integration service', 'Node.js workers with a queue for every change'],
        ['Data', 'PostgreSQL for mappings, sync state, and an audit log'],
        ['Hosting', 'AWS, with scheduled jobs for batch-only systems'],
        ['Connections', 'Shopify webhooks and APIs, ERP and POS APIs and exports'],
      ],
    },
    handover: {
      summary: 'We ran the new sync alongside manual checks until the reports matched, then switched over fully.',
      steps: ['Parallel run against manual reconciliation', 'Runbook for each alert and how to fix it', 'Dashboard access for the operations team', 'Ongoing support for system changes and upgrades'],
    },
    outcome: {
      summary: 'Store, ERP, and POS now agree on stock and orders, and the team spends its time on exceptions, not spreadsheets.',
      changes: ['Overselling from stale stock has stopped', 'Manual reconciliation replaced by daily reports', 'Failures surface as alerts instead of customer complaints'],
    },
  },

  'ai-operations-platform': {
    seoTitle: 'AI Agents for Operations Automation with Human Review: Case Study',
    seoDescription: 'How arcvel built AI agents that handle email triage, document data entry, and follow-ups, with human review for higher-risk actions.',
    discover: {
      summary: 'An operations team spent much of each day on the same steps: reading inbound emails and documents, typing data into systems, and chasing follow-ups.',
      requirements: [
        'Triage inbound email by intent and urgency',
        'Extract data from PDFs, invoices, and forms into existing systems',
        'Agents that act through the tools the team already uses',
        'A person approves anything risky or unclear',
        'A full log of what the AI did and why',
        'Customer data kept private and within agreed regions',
      ],
      constraints: ['No replacing the existing CRM and back-office tools', 'Accuracy had to be measured before anything ran on its own', 'Costs per task kept predictable'],
    },
    pitch: {
      summary: 'We picked the highest-volume, lowest-risk tasks to automate first, and agreed how accuracy would be measured before building.',
      options: [
        { name: 'Agents with tool access and human review', recommended: true, why: 'Handles the routine steps end to end, while people keep control of edge cases.' },
        { name: 'A chatbot for the team', why: 'Helpful for questions, but still leaves the data entry to people.' },
        { name: 'Rule-based automation only', why: 'Breaks on the variety of real emails and documents.' },
      ],
      agreed: ['Start with email triage and document intake', 'An evaluation set from real, anonymised examples', 'Confidence thresholds that route uncertain cases to a person'],
    },
    build: {
      summary: 'Each agent has a narrow job, a set of tools it may use, and tests it must pass before release.',
      delivered: [
        ['Email triage', 'Classification by intent and urgency, routed to the right queue with a suggested reply'],
        ['Document data entry', 'Extraction from PDFs and scans, validated against business rules before it is saved'],
        ['Work in existing tools', 'Agents that call the team’s CRM and back-office APIs through scoped permissions'],
        ['People stay in control', 'Approval steps for higher-risk actions and anything below a confidence threshold'],
        ['Full audit trail', 'Every input, tool call, and decision logged and searchable'],
        ['Privacy', 'PII redaction before model calls and data kept in agreed regions'],
      ],
      architecture: [
        ['Agents', 'Python services using LLM tool calling'],
        ['Knowledge', 'Retrieval (RAG) over policies and past cases for grounded answers'],
        ['Quality', 'Evaluation suite run on every change, plus guardrails on outputs'],
        ['Integrations', 'Email, document storage, CRM, and back-office APIs'],
      ],
    },
    handover: {
      summary: 'Agents went live in suggestion mode first, then took over tasks one by one as their accuracy held.',
      steps: ['Shadow mode: agents suggest, people decide', 'Gradual move to automatic for proven tasks', 'Review screen and training for the ops team', 'Monitoring of accuracy, cost, and response time'],
    },
    outcome: {
      summary: 'Routine triage and data entry run on their own, and the team handles the cases that need judgement.',
      changes: ['Hours back every week for the operations team', 'Faster first responses to inbound requests', 'Every automated action is logged and reviewable'],
    },
  },

  'fashion-logistics-crm': {
    seoTitle: 'Logistics-Integrated CRM for a Fashion Brand | Arcvel',
    seoDescription: 'A proposed CRM for Surat apparel brands connecting wholesale assortments, sample dispatch, exchanges, reorders, and WhatsApp.',
    discover: {
      summary: 'This concept is designed for a Surat fashion brand selling through wholesalers, multi-brand outlets, and its own storefront. Its teams need to see style, colour, size, customer history, and shipment status in the same workflow.',
      requirements: ['Book wholesale assortments against live stock', 'Track samples from dispatch to buyer follow-up', 'Manage return-to-origin (RTO), COD checks, and size exchanges', 'Connect WhatsApp conversations, orders, store history, and fit preferences'],
      constraints: ['Keep the warehouse system authoritative for stock', 'Apply retailer-specific access and pricing', 'Respect consent and opt-outs for WhatsApp messages'],
    },
    pitch: {
      summary: 'Start with the handoffs where the sales, support, and warehouse teams already lose time.',
      options: [
        { name: 'Custom CRM with logistics integrations', recommended: true, why: 'Models assortments and exchanges around apparel workflows.' },
        { name: 'Configure a general-purpose CRM', why: 'A quicker start for contact management, with custom work still needed for inventory reservations and reverse logistics.' },
      ],
      agreed: ['Pilot wholesale ordering and exchanges first', 'Add sample follow-ups, retailer self-service, and loyalty once stock and shipment events reconcile'],
    },
    build: {
      summary: 'The MVP groups five workflows around a shared buyer and order history.',
      delivered: [
        ['Matrix and assortment order pad', 'Enter style, colour, and size ratios and reserve available stock before confirming a wholesale order.'],
        ['Sample and influencer tracker', 'Track swatches, lookbooks, and PR kits, then queue a follow-up 48 hours after courier-confirmed delivery.'],
        ['RTO and exchange desk', 'Bring courier events into support tickets for COD checks, size-swap pickups, and store credit where policy allows.'],
        ['Retailer and distributor portal', 'Let authorised buyers reorder collections, browse seasonal lookbooks, and download GST invoices.'],
        ['WhatsApp and loyalty', 'Use consented customer profiles for shipment updates, size restock alerts, loyalty, and collection drops.'],
      ],
      architecture: [
        ['Inventory', 'Warehouse or ERP availability by SKU, with reservation and release handled at order confirmation.'],
        ['Logistics', 'Courier event adapters for providers such as Shiprocket, Delhivery, or Blue Dart, subject to account and API availability.'],
        ['Customer data', 'A permissioned CRM linking B2B accounts, D2C orders, support history, and fit preferences.'],
      ],
    },
    handover: {
      summary: 'Pilot the workflows with one warehouse, one sales team, and a small group of retailer accounts.',
      steps: ['Reconcile stock reservations against the warehouse system', 'Test delivery, failed COD, RTO, and exchange events', 'Train sales and support teams on handoffs and exceptions'],
    },
    outcome: {
      summary: 'Compare pilot outcomes with baseline data before expanding to more channels.',
      changes: ['Fewer assortment booking errors and stock mismatches', 'Faster sample follow-up and size exchanges', 'More repeat orders placed through retailer self-service'],
    },
  },

  'multi-restaurant-ordering-platform': {
    seoTitle: 'Online Ordering Platform for a Multi-Outlet Restaurant Chain: Case Study',
    seoDescription: 'How arcvel unified delivery-app orders, direct online ordering, and menus across outlets into one kitchen flow for a restaurant chain.',
    discover: {
      summary: 'A restaurant chain took orders from several delivery apps on separate tablets, plus phone orders. Menus and prices drifted between apps and outlets.',
      requirements: [
        'Every delivery app’s orders in one kitchen queue',
        'Direct online ordering to reduce commission on repeat customers',
        'One menu with prices and availability per outlet',
        'Mark items sold out everywhere at once',
        'QR ordering at the table',
        'Sales and order reports by outlet and channel',
      ],
      constraints: ['Kitchens are busy: screens must be simple and fast', 'Unreliable internet in some outlets', 'Delivery app integrations have strict rules and rate limits'],
    },
    pitch: {
      summary: 'We spent time in two kitchens during service before proposing anything.',
      options: [
        { name: 'One ordering platform with a kitchen display', recommended: true, why: 'Every channel in one flow, with menus managed centrally.' },
        { name: 'An off-the-shelf aggregator tool', why: 'Merges orders, but no direct ordering or per-outlet control.' },
        { name: 'Separate fixes per channel', why: 'Keeps the tablets and the double entry.' },
      ],
      agreed: ['Order intake from delivery apps first, then direct and QR ordering', 'A central menu manager with per-outlet overrides', 'Offline-tolerant kitchen screens'],
    },
    build: {
      summary: 'Orders from every channel are normalised into one format and sent to the right outlet’s kitchen screen.',
      delivered: [
        ['One kitchen queue', 'Delivery app orders received by webhook and shown on a single kitchen display'],
        ['Direct ordering', 'A fast web ordering site and checkout under the chain’s own brand'],
        ['Menus in sync', 'A central menu with per-outlet prices and availability, pushed to every channel'],
        ['Sold out everywhere', 'One switch that updates the item across all apps and the website'],
        ['Table ordering', 'QR codes per table that open the outlet’s live menu'],
        ['Reporting', 'Sales and order volume by outlet, channel, and time of day'],
      ],
      architecture: [
        ['Ordering site and kitchen display', 'Next.js'],
        ['Order service', 'Node.js with webhooks for each delivery platform'],
        ['Data', 'PostgreSQL for menus, outlets, and orders'],
        ['Resilience', 'Kitchen screens that queue actions and catch up after a dropped connection'],
      ],
    },
    handover: {
      summary: 'We rolled out one outlet at a time and trained each kitchen during a quiet shift.',
      steps: ['Pilot outlet, then a staged rollout', 'Hands-on training for kitchen and front-of-house staff', 'Menu manager training for the central team', 'Support during the first weekends of each outlet'],
    },
    outcome: {
      summary: 'Every channel lands in one kitchen queue, and the central team controls menus for all outlets from one place.',
      changes: ['Fewer missed orders and no more tablet juggling', 'Menus and prices consistent across apps and outlets', 'A direct ordering channel the chain owns'],
    },
  },
}
