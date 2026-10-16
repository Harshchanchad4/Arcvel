// Extra content for the shared industry template (app/industries/[slug]).
// Each industry page follows the same story: the problems teams face, the
// solutions and how the technology helps, the integrations involved, how Arcvel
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
  fintech: {
    name: 'fintech',
    seoTitle: 'Fintech Software Development for US, UK & EU Companies',
    seoDescription: 'Fintech software development for the US, UK, EU, and India: payment platforms, lending and trading systems, banking and open-banking integrations, KYC, and fraud tooling.',
    challenges: [
      { title: 'Money that does not add up', copy: 'Retries, webhooks, and partial failures create duplicate charges and ledgers that drift from the bank.' },
      { title: 'Slow, manual onboarding', copy: 'KYC and AML checks done by hand lose customers at sign-up and leave gaps auditors will find.' },
      { title: 'Fraud that outpaces rules', copy: 'Static rules either block good customers or miss new fraud patterns entirely.' },
      { title: 'Compliance across markets', copy: 'PCI DSS, PSD2, FCA, and RBI rules differ, and every new country adds work.' },
      { title: 'Legacy cores and brittle integrations', copy: 'Old banking cores and many providers make every new product feature slow and risky.' },
      { title: 'Reporting nobody trusts', copy: 'Finance, risk, and regulators each pull different numbers from different systems.' },
    ],
    solutions: [
      { title: 'Double-entry ledger and reconciliation', fixes: [0, 5], copy: 'A single source of truth for every balance and movement, reconciled daily against banks and processors.', how: 'Idempotent APIs and an append-only ledger mean a retried request can never move money twice, and every number traces back to an entry.', tech: ['PostgreSQL', 'Event sourcing', 'Stripe', 'Bank APIs'] },
      { title: 'Automated KYC and AML onboarding', fixes: [1, 3], copy: 'Identity, document, and sanctions checks in one flow, with manual review only for real edge cases.', how: 'Provider APIs verify identity in seconds, risk scores route each case, and every decision is logged for audit.', tech: ['Onfido', 'Sumsub', 'ComplyAdvantage', 'Workflow engine'] },
      { title: 'Real-time fraud and risk scoring', fixes: [2], copy: 'Transactions scored as they happen, combining rules and machine learning your risk team can understand.', how: 'Streaming events feed models that explain each score, so analysts see why something was flagged and tune it.', tech: ['Kafka', 'Python', 'ML models', 'Feature store'] },
      { title: 'Modern APIs around legacy cores', fixes: [4], copy: 'A clean API layer in front of older systems, so new products ship without touching the core every time.', how: 'An integration layer translates between modern services and legacy formats, with queues absorbing slow or failing upstreams.', tech: ['Node.js', 'Go', 'Queues', 'Open banking'] },
    ],
    integrations: [
      ['Payments & processing', ['Stripe', 'Adyen', 'Checkout.com', 'Razorpay', 'PayPal', 'Apple Pay & Google Pay']],
      ['Banking & open banking', ['Plaid', 'TrueLayer', 'Tink', 'Modern Treasury', 'Core banking APIs', 'UPI & Account Aggregator']],
      ['Identity & compliance', ['Onfido', 'Sumsub', 'Persona', 'ComplyAdvantage', 'e-signatures']],
      ['Data & reporting', ['Snowflake', 'dbt', 'Metabase', 'Accounting & ERP']],
    ],
    compliance: [
      { region: 'United States', rules: ['PCI DSS', 'SOC 2', 'GLBA', 'State money transmission rules'] },
      { region: 'United Kingdom', rules: ['FCA requirements', 'UK Open Banking', 'UK GDPR', 'Strong customer authentication'] },
      { region: 'European Union', rules: ['PSD2 and SCA', 'GDPR', 'DORA', 'MiCA for crypto-assets'] },
      { region: 'India', rules: ['RBI guidelines', 'Payment data localisation', 'DPDP Act', 'UPI and NPCI rules'] },
    ],
    commerce: {
      title: 'Where fintech meets e-commerce',
      copy: 'Payments are where D2C brands win or lose the sale. We build the checkout, wallet, and payout systems behind online stores and marketplaces.',
      points: ['Checkout, BNPL, and local payment methods', 'Refunds, chargebacks, and reconciliation', 'Marketplace and seller payouts', 'COD-to-prepaid and payment link flows'],
    },
    related: ['/solutions/software-engineering', '/solutions/ai-automation', '/solutions/cloud-devops'],
    faqs: [
      ['Do you build fintech software for companies in the US, UK, and EU?', 'Yes. We build payment, lending, banking, and wealth products for companies in the US, UK, EU, India, and other markets, with each market’s rules planned in from the start.'],
      ['Are you PCI DSS compliant?', 'We design systems to meet PCI DSS, usually by keeping card data with a certified processor such as Stripe or Adyen so your scope stays small. Your own certification is done with a qualified assessor.'],
      ['Can you integrate open banking?', 'Yes. We work with Plaid in the US, TrueLayer and Tink in the UK and EU, and Account Aggregator in India, for account data, payments, and verification.'],
      ['How do you make sure money is never lost or duplicated?', 'Idempotent APIs, a double-entry ledger, and daily reconciliation against banks and processors. Every movement is traceable, and retries cannot create duplicates.'],
    ],
  },
  healthcare: {
    name: 'healthcare',
    seoTitle: 'Healthcare Software Development (HIPAA, UK & EU)',
    seoDescription: 'Healthcare software development for the US, UK, and EU: HIPAA-aware patient portals, telehealth, EHR and FHIR integrations, and clinical tools built with privacy by design.',
    challenges: [
      { title: 'Data stuck in separate systems', copy: 'EHRs, labs, and devices rarely talk to each other, so clinicians re-enter the same information.' },
      { title: 'Privacy risk at every step', copy: 'Protected health information spread across tools makes breaches and failed audits more likely.' },
      { title: 'Admin work burning out staff', copy: 'Scheduling, intake, notes, and billing take time away from patients.' },
      { title: 'Patients who drop off', copy: 'Clunky portals and hard-to-book appointments mean missed visits and poor follow-up.' },
      { title: 'Different rules in every market', copy: 'HIPAA, NHS standards, and EU medical device rules each change how a product must be built.' },
      { title: 'Systems that must not fail', copy: 'Downtime in a clinical tool affects care, not just revenue.' },
    ],
    solutions: [
      { title: 'FHIR-based interoperability', fixes: [0], copy: 'Your product reads and writes patient data with existing EHRs instead of becoming another silo.', how: 'Standard HL7 and FHIR APIs map records between systems, so data flows once and stays consistent everywhere.', tech: ['FHIR', 'HL7', 'Epic & Cerner APIs', 'Integration engine'] },
      { title: 'Privacy-by-design architecture', fixes: [1, 4], copy: 'PHI is isolated, encrypted, and only visible to the people who need it, with every access logged.', how: 'Encryption, role-based access, and audit logs are built into the platform, so protection does not depend on people following policy.', tech: ['AWS or Azure (HIPAA-eligible)', 'KMS', 'Audit logging', 'SSO'] },
      { title: 'AI for clinical admin', fixes: [2], copy: 'Intake, triage notes, coding suggestions, and summaries drafted by AI and checked by staff.', how: 'Models grounded in your forms and guidelines draft the paperwork, while a clinician reviews and approves every output.', tech: ['LLMs', 'RAG', 'Speech-to-text', 'Human review'] },
      { title: 'Patient portals and telehealth', fixes: [3, 5], copy: 'Booking, video visits, messages, results, and payments in one reliable, accessible app.', how: 'Mobile and web apps built on resilient cloud services, with reminders and self-service that keep patients engaged.', tech: ['React Native', 'WebRTC video', 'Notifications', 'Payments'] },
    ],
    integrations: [
      ['Clinical systems', ['Epic', 'Oracle Health (Cerner)', 'athenahealth', 'NHS Spine & GP systems', 'HL7 v2', 'FHIR R4']],
      ['Care delivery', ['Twilio video', 'Zoom for Healthcare', 'e-prescribing', 'Lab & imaging systems']],
      ['Devices & monitoring', ['Apple HealthKit', 'Google Health Connect', 'Wearables', 'BLE medical devices']],
      ['Payments & admin', ['Stripe', 'Insurance & claims APIs', 'Scheduling', 'CRM']],
    ],
    compliance: [
      { region: 'United States', rules: ['HIPAA and HITECH', 'ONC Cures Act and FHIR access', 'FDA rules for software as a medical device'] },
      { region: 'United Kingdom', rules: ['UK GDPR', 'NHS Data Security and Protection Toolkit', 'DCB0129 and DCB0160 clinical safety', 'UK Core FHIR'] },
      { region: 'European Union', rules: ['GDPR for health data', 'EU MDR for medical software', 'European Health Data Space'] },
      { region: 'India', rules: ['DPDP Act', 'ABDM health records'] },
    ],
    commerce: {
      title: 'Where healthcare meets e-commerce',
      copy: 'Health and wellness is one of the fastest-growing D2C categories. We build stores and apps for brands that sell health products direct, with the care that category needs.',
      points: ['Subscriptions for supplements and refills', 'Online consultations before purchase', 'Health questionnaires and safe data handling', 'Claims and product content kept compliant'],
    },
    related: ['/solutions/software-engineering', '/solutions/mobile', '/solutions/ai-automation'],
    faqs: [
      ['Do you build HIPAA-compliant software?', 'We build HIPAA-aware systems: encryption, access controls, audit logs, and HIPAA-eligible cloud services under a business associate agreement. Formal compliance also depends on your own policies and processes.'],
      ['Can you integrate with Epic, Cerner, or NHS systems?', 'Yes. We use FHIR and HL7 to connect with Epic, Oracle Health (Cerner), athenahealth, and NHS services, depending on what each system and market allows.'],
      ['Do you build healthcare software for the UK and Europe?', 'Yes. For the UK we design for UK GDPR, the NHS DSP Toolkit, and DCB0129 clinical safety. For the EU we design for GDPR and, where relevant, EU MDR.'],
      ['Can AI be used safely in healthcare products?', 'Yes, with limits. We use AI for admin work like intake and summaries, grounded in your own guidance, with a clinician approving every output that affects care.'],
    ],
  },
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
