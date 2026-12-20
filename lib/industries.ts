// Extra content for the shared industry template (app/industries/[slug]).
// Each industry page follows the same story: the problems teams face, the
// solutions and how the technology helps, the integrations involved, how arcvel
// helps, the rules we design for in each region, and where it meets e-commerce.
// Compliance lists are what we design around, not certifications we hold.

export type IndustryChallenge = { title: string; copy: string }
export type IndustrySolution = { title: string; fixes: number[]; copy: string; how: string; tech: string[] }
export type IndustryExtras = {
  name: string
  seoTitle: string
  seoDescription: string
  challenges: IndustryChallenge[]
  solutions: IndustrySolution[]
  integrations: [string, string[]][]
  compliance: { region: string; rules: string[] }[]
  commerce: { title: string; copy: string; points: string[] }
  related: string[]
  faqs: [string, string][]
}

export const industryExtras: Record<string, IndustryExtras> = {
  'saas-startups': {
    name: 'SaaS',
    seoTitle: 'SaaS & Startup MVP Development for US, UK & EU Founders',
    seoDescription: 'SaaS and MVP development for founders in the US, UK, EU, and worldwide: multi-tenant platforms, billing, SSO, integrations, and AI features built to launch fast and scale.',
    challenges: [
      { title: 'An MVP that takes too long', copy: 'Months pass building features nobody asked for, while runway and the market move on.' },
      { title: 'Fast code that will not scale', copy: 'The first version works for ten customers and breaks at a hundred.' },
      { title: 'Enterprise deals stuck on security', copy: 'SSO, audit logs, and SOC 2 questions block the bigger contracts.' },
      { title: 'Billing that leaks revenue', copy: 'Plans, trials, usage, and taxes handled by hand cause mistakes and churn.' },
      { title: 'Customers asking for integrations', copy: 'Every prospect wants your product to work with their stack.' },
      { title: 'Pressure to add AI', copy: 'Investors and customers expect AI features that are actually useful, not a chatbot bolt-on.' },
    ],
    solutions: [
      { title: 'A lean MVP on a scalable base', fixes: [0, 1], copy: 'The smallest product that proves the business, on an architecture you will not have to throw away.', how: 'A modular monolith with clean boundaries ships fast now and splits into services later only if it needs to.', tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Vercel or AWS'] },
      { title: 'Enterprise-ready by design', fixes: [2], copy: 'Multi-tenancy, roles, SSO, and audit logs that pass security reviews.', how: 'Tenant isolation and access control at the data layer, with SAML/OIDC sign-in and evidence ready for SOC 2.', tech: ['Auth0 or WorkOS', 'RBAC', 'Audit logs', 'Vanta or Drata'] },
      { title: 'Subscription and usage billing', fixes: [3], copy: 'Plans, trials, seats, usage, and global tax handled automatically.', how: 'Usage events feed the billing system, which invoices, collects, and handles sales tax and VAT across countries.', tech: ['Stripe Billing', 'Usage metering', 'Tax engines', 'Webhooks'] },
      { title: 'Integrations and useful AI', fixes: [4, 5], copy: 'A public API, webhooks, and native integrations, plus AI features built on your product data.', how: 'A versioned API and integration framework make each new connector quick, and AI features use your data with evals in place.', tech: ['REST & GraphQL', 'Webhooks', 'LLMs', 'Vector search'] },
    ],
    integrations: [
      ['Billing & payments', ['Stripe', 'Paddle', 'Chargebee', 'Razorpay']],
      ['Auth & security', ['Auth0', 'WorkOS', 'Clerk', 'Okta & Azure AD SSO']],
      ['Product & growth', ['Segment', 'PostHog', 'Amplitude', 'Intercom', 'HubSpot']],
      ['Customer integrations', ['Slack', 'Salesforce', 'Google Workspace', 'Microsoft 365', 'Zapier', 'Shopify']],
    ],
    compliance: [
      { region: 'United States', rules: ['SOC 2', 'CCPA and CPRA', 'Section 508 accessibility'] },
      { region: 'United Kingdom', rules: ['UK GDPR', 'Cyber Essentials'] },
      { region: 'European Union', rules: ['GDPR and data processing agreements', 'EU data residency', 'European Accessibility Act', 'NIS2 for critical services'] },
      { region: 'Global', rules: ['ISO 27001-ready practices', 'WCAG 2.2 accessibility'] },
    ],
    commerce: {
      title: 'Where SaaS meets e-commerce',
      copy: 'Some of the best SaaS businesses serve online stores. We build Shopify apps and commerce SaaS products for the brands we already know well.',
      points: ['Public and custom Shopify apps', 'Multi-store analytics and reporting tools', 'Marketplace and inventory sync products', 'AI tools for product content and support'],
    },
    related: ['/solutions/software-engineering', '/solutions/ai-automation', '/solutions/cloud-devops'],
    faqs: [
      ['How fast can you build an MVP?', 'Most MVPs take 8 to 12 weeks from discovery to launch, depending on scope. We agree the scope, timeline, and cost in writing before we start.'],
      ['Do you work with startups in the US, UK, and Europe?', 'Yes. We work with founders and product teams in the US, UK, EU, India, and worldwide, with a daily overlap with your working hours.'],
      ['Can you help us get ready for SOC 2?', 'Yes. We build the technical controls SOC 2 asks for, such as access control, logging, encryption, and change management, and work with tools like Vanta or Drata. The audit itself is done by an accredited firm.'],
      ['Will we own the code and IP?', 'Yes. Code, IP, and infrastructure accounts are yours from day one, so you can raise, hire, and keep building without lock-in.'],
    ],
  },
  logistics: {
    name: 'logistics',
    seoTitle: 'Logistics & Supply Chain Software Development (US, UK, EU)',
    seoDescription: 'Logistics software development for the US, UK, EU, and India: real-time tracking, route optimisation, warehouse systems, carrier and 3PL integrations, and AI for operations.',
    challenges: [
      { title: 'No live view of shipments', copy: 'Teams chase carriers by phone and email to find out where things are.' },
      { title: 'Inventory that drifts', copy: 'Stock in the warehouse, the store, and the ERP never quite match.' },
      { title: 'Routes planned by hand', copy: 'Manual planning wastes fuel, time, and driver hours.' },
      { title: 'Paperwork everywhere', copy: 'Invoices, delivery notes, and customs forms are re-typed into multiple systems.' },
      { title: 'Too many carriers and partners', copy: 'Each 3PL, carrier, and marketplace has its own format and API.' },
      { title: 'Late, unhappy customers', copy: 'Missed ETAs and no updates lead to support tickets and lost repeat business.' },
    ],
    solutions: [
      { title: 'Real-time tracking and visibility', fixes: [0, 5], copy: 'One live map and timeline for every shipment, with proactive updates to customers.', how: 'Carrier APIs, telematics, and driver apps stream events into one system that predicts ETAs and alerts on delays.', tech: ['Event streaming', 'Telematics', 'Maps APIs', 'Notifications'] },
      { title: 'Warehouse and inventory sync', fixes: [1, 4], copy: 'Stock levels that match across warehouse, store, marketplaces, and ERP.', how: 'Two-way integrations update every system from one source of stock, with alerts when something does not reconcile.', tech: ['WMS integrations', 'ERP APIs', 'Queues', 'PostgreSQL'] },
      { title: 'Route and dispatch optimisation', fixes: [2], copy: 'Routes and loads planned automatically around time windows, capacity, and traffic.', how: 'Optimisation solvers and traffic data produce better plans in seconds, which dispatchers can still adjust.', tech: ['OR-Tools', 'Google Maps Platform', 'Python', 'Driver app'] },
      { title: 'AI document processing', fixes: [3], copy: 'Invoices, PODs, and customs documents read and posted automatically.', how: 'Document AI extracts fields and line items, checks them against orders, and sends only exceptions to staff.', tech: ['Document AI', 'LLMs', 'OCR', 'Workflow engine'] },
    ],
    integrations: [
      ['Carriers & shipping', ['FedEx', 'UPS', 'DHL', 'Royal Mail', 'Shiprocket', 'EasyPost']],
      ['Warehouse & ERP', ['NetSuite', 'SAP', 'Microsoft Dynamics', 'Zoho Inventory', 'ShipBob & 3PL APIs']],
      ['Fleet & telematics', ['Samsara', 'Geotab', 'GPS trackers', 'Google Maps Platform']],
      ['Commerce channels', ['Shopify', 'Amazon', 'Fynd', 'Marketplaces']],
    ],
    compliance: [
      { region: 'United States', rules: ['FMCSA ELD rules', 'CBP customs (ACE) filings', 'CCPA for driver and customer data'] },
      { region: 'United Kingdom', rules: ['HMRC CDS customs', 'Tachograph and driver hours', 'UK GDPR for location data'] },
      { region: 'European Union', rules: ['eFTI electronic freight information', 'ICS2 customs', 'GDPR for location data'] },
      { region: 'India', rules: ['GST e-way bills', 'GST e-invoicing', 'DPDP Act'] },
    ],
    commerce: {
      title: 'Where logistics meets e-commerce',
      copy: 'For D2C brands, delivery is part of the product. We connect stores to warehouses and carriers so orders ship fast and customers always know where they are.',
      points: ['Shipping rates and delivery dates at checkout', 'Branded tracking pages and updates', 'Returns and exchanges automation', 'RTO reduction and COD verification'],
    },
    related: ['/solutions/software-engineering', '/solutions/mobile', '/solutions/ai-automation'],
    faqs: [
      ['Can you integrate our carriers, 3PL, and ERP?', 'Yes. We connect carriers like FedEx, UPS, DHL, and Royal Mail, 3PLs, and ERPs like NetSuite and SAP, so orders, stock, and tracking stay in sync.'],
      ['Do you build logistics software for the US, UK, and EU?', 'Yes. We build for logistics and supply-chain teams in the US, UK, EU, India, and other markets, including customs and driver-data rules for each.'],
      ['Can you build an app for our drivers?', 'Yes. We build offline-first driver and warehouse apps with tasks, scanning, photos, and proof of delivery that sync as soon as there is signal.'],
      ['Can AI help our operations team?', 'Yes. Common uses are reading invoices and shipping documents, predicting ETAs and delays, and answering “where is my order?” questions automatically.'],
    ],
  },
  'professional-services': {
    name: 'professional services',
    seoTitle: 'Software & AI for Professional Services Firms (US, UK, EU)',
    seoDescription: 'Software and AI for law, accounting, consulting, and agency firms in the US, UK, and EU: client portals, document automation, practice tools, and AI copilots on your own knowledge.',
    challenges: [
      { title: 'Billable hours lost to admin', copy: 'Intake, drafting, and reporting eat time that should go to clients.' },
      { title: 'Knowledge locked in people', copy: 'Precedents and know-how live in inboxes and senior heads, not a searchable system.' },
      { title: 'Clients chasing updates', copy: 'Status questions arrive by email because there is no single place to look.' },
      { title: 'Tools that do not connect', copy: 'CRM, documents, time tracking, and billing are separate, so data is typed twice.' },
      { title: 'Strict confidentiality rules', copy: 'Client data and privilege must be protected in every tool, including AI.' },
      { title: 'Growth tied to headcount', copy: 'More clients means more hires, because the work does not scale.' },
    ],
    solutions: [
      { title: 'AI copilots on your own knowledge', fixes: [1, 5], copy: 'Search and drafting across your precedents, templates, and past work, with sources shown.', how: 'Retrieval (RAG) grounds answers in your documents, with permissions respected, so the AI cites your firm instead of guessing.', tech: ['LLMs', 'RAG', 'Vector database', 'SharePoint & Drive'] },
      { title: 'Document and workflow automation', fixes: [0, 5], copy: 'Engagement letters, reports, and filings drafted from data you already hold.', how: 'Templates and AI generate first drafts, workflows route them for review and signature, and nothing is retyped.', tech: ['Document generation', 'DocuSign', 'Workflow engine', 'LLMs'] },
      { title: 'Client portals', fixes: [2], copy: 'One secure place for documents, status, messages, and invoices.', how: 'A portal on top of your systems shows live status and handles secure uploads, cutting status emails.', tech: ['Next.js', 'SSO', 'Secure file storage', 'Payments'] },
      { title: 'Connected practice systems', fixes: [3, 4], copy: 'CRM, matters or projects, time, and billing working as one, with access controls built in.', how: 'Integrations sync records across tools, and role-based access plus audit logs keep confidential data contained.', tech: ['HubSpot or Salesforce', 'Xero or QuickBooks', 'APIs', 'Audit logs'] },
    ],
    integrations: [
      ['Documents & knowledge', ['Microsoft 365', 'SharePoint', 'Google Workspace', 'iManage', 'NetDocuments']],
      ['CRM & practice', ['HubSpot', 'Salesforce', 'Clio', 'Harvest', 'Monday.com']],
      ['Finance & billing', ['Xero', 'QuickBooks', 'Stripe', 'Sage']],
      ['Signing & intake', ['DocuSign', 'Adobe Sign', 'Typeform', 'Calendly']],
    ],
    compliance: [
      { region: 'United States', rules: ['Client confidentiality and privilege', 'SOC 2', 'CCPA'] },
      { region: 'United Kingdom', rules: ['UK GDPR', 'SRA and ICAEW standards', 'Money laundering regulations'] },
      { region: 'European Union', rules: ['GDPR', 'eIDAS e-signatures', 'EU AML rules'] },
      { region: 'Global', rules: ['ISO 27001-ready practices', 'Private AI with no training on your data'] },
    ],
    commerce: {
      title: 'Where professional services meet e-commerce',
      copy: 'Agencies and consultancies that serve online brands need engineering that keeps up with them. We work as the technical partner behind their client work.',
      points: ['White-label Shopify and headless builds', 'Client reporting dashboards across stores', 'Conversion and performance audits', 'AI tools for content and support teams'],
    },
    related: ['/solutions/ai-automation', '/solutions/software-engineering', '/recruitment'],
    faqs: [
      ['Is AI safe to use with confidential client data?', 'Yes, when set up properly. We use private deployments and enterprise model terms with no training on your data, keep document permissions, and log every query.'],
      ['Can you build on top of Microsoft 365 or Google Workspace?', 'Yes. We connect to SharePoint, OneDrive, Google Drive, and document systems like iManage and NetDocuments, so copilots and portals use what you already have.'],
      ['Do you work with firms in the US, UK, and Europe?', 'Yes. We build for law, accounting, consulting, and agency firms in the US, UK, EU, and worldwide, designed around each market’s confidentiality and data rules.'],
      ['Can you work as a white-label partner for our agency?', 'Yes. Agencies bring us in to build Shopify, headless, and custom projects for their clients, under their brand and process.'],
    ],
  },
}

industryExtras['crm-development'] = {
  name: 'crm-development',
  seoTitle: 'CRM Development for Manufacturing & D2C Brands',
  seoDescription: 'Custom CRM development for manufacturing and D2C brands, connecting customer records, sales, service, production, dealers, and commerce systems.',
  challenges: [
    { title: 'Customer data is split everywhere', copy: 'Sales, service, production, and commerce teams each keep a different version of the customer.' },
    { title: 'Quotes and enquiries move slowly', copy: 'Requests are copied between inboxes, spreadsheets, ERP screens, and sales tools.' },
    { title: 'Dealer and wholesale context is missing', copy: 'Partners need visibility into products, quotes, orders, and support without exposing internal systems.' },
    { title: 'Repeat purchase is hard to see', copy: 'D2C teams cannot connect campaigns, order history, support, and retention signals.' },
    { title: 'Service issues arrive too late', copy: 'Customer and product issues are discovered after they become escalations.' },
    { title: 'Every integration becomes a project', copy: 'ERP, Shopify, warehouse, support, and analytics systems drift apart over time.' },
  ],
  solutions: [
    { title: 'Customer 360 and account intelligence', fixes: [0, 3], copy: 'One reliable customer record across sales, service, production, orders, and marketing.', how: 'We model the account, contact, order, product, and interaction relationships once, then expose the right context to each team.', tech: ['PostgreSQL', 'Next.js', 'CRM APIs', 'Event webhooks'] },
    { title: 'Quote, enquiry, and dealer workflows', fixes: [1, 2], copy: 'Move an opportunity from enquiry to quote to order without retyping the same data.', how: 'Rules route work to the right team, keep approvals visible, and give partners a secure portal for the information they need.', tech: ['Workflow engine', 'Role-based access', 'Partner portal', 'ERP APIs'] },
    { title: 'Service and support operations', fixes: [4], copy: 'Turn customer issues into visible cases with ownership, history, and next actions.', how: 'Support requests connect to the customer, order, product, and previous conversations so teams resolve issues with context.', tech: ['Support inbox', 'SLA workflows', 'Notifications', 'Audit logs'] },
    { title: 'Connected commerce and production data', fixes: [5], copy: 'Keep CRM, Shopify, ERP, warehouse, and analytics systems aligned.', how: 'Events, retries, reconciliation, and clear system ownership keep customer and operational data dependable.', tech: ['Shopify', 'ERP integrations', 'Queues', 'Data quality checks'] },
  ],
  integrations: [
    ['Commerce & CRM', ['Shopify', 'HubSpot', 'Salesforce', 'Custom storefronts', 'Customer data platforms']],
    ['Manufacturing & ERP', ['SAP', 'NetSuite', 'Microsoft Dynamics', 'Odoo', 'Dealer portals']],
    ['Operations & support', ['Zendesk', 'Intercom', 'Warehouse APIs', 'Email and messaging', 'Service tools']],
    ['Data & automation', ['PostgreSQL', 'Snowflake', 'Webhooks', 'Workflow engines', 'AI agents']],
  ],
  compliance: [
    { region: 'United States', rules: ['Role-based access', 'Audit logging', 'CCPA where applicable'] },
    { region: 'United Kingdom', rules: ['UK GDPR', 'Access and retention controls', 'Operational audit trails'] },
    { region: 'European Union', rules: ['GDPR', 'Data processing agreements', 'European Accessibility Act'] },
    { region: 'Global', rules: ['Least-privilege access', 'Encryption in transit and at rest', 'Documented data ownership'] },
  ],
  commerce: { title: 'Where CRM meets D2C commerce', copy: 'Connect customer profiles, orders, support, loyalty, and retention workflows so the storefront experience improves with every interaction.', points: ['Customer 360 for repeat purchase', 'Post-purchase support and returns', 'Campaign and catalogue context', 'Dealer and wholesale workflows'] },
  related: ['/solutions/software-engineering', '/solutions/ai-automation', '/recruitment'],
  faqs: [
    ['Can you build a CRM around our ERP?', 'Yes. We can keep the ERP as the system of record for products, production, or finance while giving sales and service teams a faster CRM layer.'],
    ['Can the CRM support both manufacturing and D2C?', 'Yes. We design the shared customer and product model first, then give each channel its own workflows, permissions, and views.'],
    ['Do you integrate Shopify and existing support tools?', 'Yes. Orders, customer profiles, returns, support cases, and marketing signals can be connected with clear ownership and reliable sync.'],
  ],
}

industryExtras.travel = {
  name: 'travel',
  seoTitle: 'Travel & Hospitality Software Development',
  seoDescription: 'Travel and hospitality software development for booking, guest journeys, itineraries, partner operations, payments, and service automation.',
  challenges: [
    { title: 'Booking and operations are disconnected', copy: 'A reservation is made in one system while the guest journey is managed somewhere else.' },
    { title: 'Guests repeat the same questions', copy: 'Teams spend time answering status, itinerary, change, and arrival questions manually.' },
    { title: 'Supplier information changes constantly', copy: 'Availability, prices, room or route details, and partner rules drift across channels.' },
    { title: 'Changes create service friction', copy: 'Cancellations, upgrades, refunds, and itinerary changes require too many handoffs.' },
    { title: 'Teams lack a live operating view', copy: 'Managers see pieces of the trip but not the full set of bookings, exceptions, and guest needs.' },
    { title: 'Repeat travel is underused', copy: 'Past trips and preferences are not connected to loyalty, offers, and service.' },
  ],
  solutions: [
    { title: 'Booking and guest journey platform', fixes: [0, 1, 3], copy: 'A connected flow from discovery and booking through arrival, changes, and post-trip support.', how: 'Web and mobile experiences share one reservation and identity layer, with clear status and self-service at every step.', tech: ['Next.js', 'React Native', 'Payments', 'Notifications'] },
    { title: 'Itinerary and partner operations', fixes: [2, 4], copy: 'Keep suppliers, availability, itineraries, and exceptions visible to the teams coordinating the trip.', how: 'Partner APIs and internal workflows bring changes into one operating view, with approvals for sensitive updates.', tech: ['Partner APIs', 'Workflow engine', 'Operations dashboard', 'Event streaming'] },
    { title: 'Travel CRM and loyalty', fixes: [5], copy: 'Use guest preferences, history, and service context to create better repeat experiences.', how: 'Customer profiles connect trips, requests, offers, and support so marketing and operations work from the same history.', tech: ['CRM', 'Customer data model', 'Segmentation', 'Personalisation'] },
    { title: 'AI guest and operations support', fixes: [1, 4], copy: 'Automate routine questions and surface exceptions while keeping a person in control.', how: 'Grounded agents answer from current booking and policy data, escalating changes and edge cases to staff.', tech: ['RAG', 'LLMs', 'Policy retrieval', 'Human review'] },
  ],
  integrations: [
    ['Booking & inventory', ['Booking engines', 'GDS and supplier APIs', 'Property systems', 'Availability feeds']],
    ['Guest experience', ['Payments', 'Email and SMS', 'Maps and itinerary APIs', 'Reviews and loyalty']],
    ['Operations', ['Partner portals', 'Housekeeping and service tools', 'CRM', 'Analytics']],
    ['AI & automation', ['RAG', 'Workflow engines', 'Document processing', 'Support agents']],
  ],
  compliance: [
    { region: 'United States', rules: ['PCI-aware payments', 'CCPA where applicable', 'Accessibility for booking journeys'] },
    { region: 'United Kingdom', rules: ['UK GDPR', 'Consumer booking protections', 'Accessible travel information'] },
    { region: 'European Union', rules: ['GDPR', 'PSD2-aware payments', 'European Accessibility Act'] },
    { region: 'Global', rules: ['Secure identity and payments', 'Partner data agreements', 'Operational audit trails'] },
  ],
  commerce: { title: 'Where travel meets direct commerce', copy: 'Let guests book directly, manage the trip themselves, and receive relevant offers and support without losing the human touch.', points: ['Direct booking and payments', 'Guest portals and itinerary changes', 'Loyalty and repeat travel', 'AI support grounded in live trip data'] },
  related: ['/solutions/software-engineering', '/solutions/mobile', '/solutions/ai-automation'],
  faqs: [
    ['Can you connect booking and guest operations?', 'Yes. We connect reservation, guest identity, itinerary, supplier, service, and notification data into one journey.'],
    ['Can you connect our booking engine to supplier inventory?', 'We map availability, pricing, confirmation, and cancellation to the data your suppliers provide, then plan the integration around your access and booking rules.'],
    ['Can you build a guest mobile app?', 'Yes. We build web and mobile experiences for booking, check-in, itinerary updates, service requests, and loyalty.'],
    ['Can AI answer travel questions safely?', 'Yes. We ground answers in current booking, itinerary, and policy data and route changes or sensitive cases to staff.'],
  ],
}
