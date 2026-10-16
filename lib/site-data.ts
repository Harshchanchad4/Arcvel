export const solutionLinks = [{title:'AI Agents & Agentic Automation',href:'/solutions/ai-automation',copy:'Autonomous agents, multi-agent systems, copilots, RAG, and workflow automation.'},{title:'Software Engineering',href:'/solutions/software-engineering',copy:'SaaS platforms, APIs, backends, and modern product architecture.'},{title:'Mobile Engineering',href:'/solutions/mobile',copy:'Cross-platform and native mobile products built for real users.'},{title:'Cloud & DevOps',href:'/solutions/cloud-devops',copy:'Secure infrastructure, CI/CD, observability, and scale.'}]
export const serviceLinks = [
  {title:'AI Agents & Agentic Automation',href:'/solutions/ai-automation',copy:'Autonomous agents, copilots, and intelligent automation built to run in production—not just demos.',points:['Multi-agent orchestration and tool use','RAG pipelines grounded in your own data','Copilots embedded in existing workflows','Human-in-the-loop guardrails and evals']},
  {title:'Web & Software Engineering',href:'/solutions/software-engineering',copy:'Modern applications and APIs with an architecture that stays maintainable as you scale.',points:['Product web apps, portals, and dashboards','Well-documented, versioned APIs','Scalable, testable system architecture','Performance, accessibility, and QA baked in']},
  {title:'Mobile Engineering',href:'/solutions/mobile',copy:'Reliable mobile products built with the right technology for your users and roadmap.',points:['Cross-platform React Native and Flutter','Native iOS and Android where it counts','Offline-first behavior and real-time sync','App Store and Play Store delivery']},
  {title:'Backend & API Engineering',copy:'Durable services and clean data models that hold up under real-world load and change.',points:['Robust services and clean data models','Third-party and internal integrations','Event-driven and async processing','Auth, rate limiting, and observability']},
  {title:'Cloud & DevOps',href:'/solutions/cloud-devops',copy:'Deployment automation and infrastructure that make shipping safe, repeatable, and fast.',points:['CI/CD and infrastructure as code','Containers and orchestration','Monitoring, logging, and alerting','Security hardening and cost control']},
  {title:'Maintenance & Scaling',copy:'Keep important systems healthy, secure, and ready to grow long after launch.',points:['Proactive monitoring and support','Performance and scalability tuning','Security patching and upgrades','Ongoing feature development']},
  {title:'Technology Modernization',copy:'Reduce technical drag and create a clear, low-risk path off aging systems.',points:['Legacy assessment and roadmap','Incremental refactoring and rewrites','Cloud and framework migration','Lower technical debt and risk']},
  {title:'Product Development',copy:'From early product direction to production-ready software, with iteration guided by real usage.',points:['Discovery and product direction','Rapid prototyping and MVPs','Iterative delivery to production','Analytics-informed iteration']},
  {title:'Data Engineering & Analytics',copy:'Pipelines, warehouses, and analytics that turn scattered data into decisions people trust.',points:['Ingestion and ETL/ELT pipelines','Warehouses and lakehouse modeling','Dashboards and self-serve analytics','Data quality, lineage, and governance']},
]
// Deep dives on /services for the services without their own solution page.
// `when` is the situation a buyer recognises; `d2c` is how it applies to D2C and
// e-commerce brands, our main focus; `alsoFor` names the other industries it serves.
export type ServiceDetail = { id: string; title: string; when: string; copy: string; points: string[]; d2c: string; alsoFor: { label: string; href: string }[]; outcome: string }
const ind = {
  fintech: { label: 'Fintech', href: '/industries/fintech' },
  health: { label: 'Healthcare', href: '/industries/healthcare' },
  saas: { label: 'SaaS & startups', href: '/industries/saas-startups' },
  logistics: { label: 'Logistics', href: '/industries/logistics' },
  services: { label: 'Professional services', href: '/industries/professional-services' },
}
export const serviceDetails: ServiceDetail[] = [
  {
    id: 'maintenance-scaling',
    title: 'Maintenance & Scaling',
    when: 'Your product is live, growing, and needs someone watching it every day.',
    copy: 'We keep important systems healthy, secure, and fast as traffic grows, including launches into new countries and time zones. Monitoring and support cover the hours your users are active, wherever they are.',
    points: ['Proactive monitoring and support', 'Performance and scalability tuning', 'Security patching and upgrades', 'Ongoing feature development'],
    d2c: 'Shopify and headless stores kept fast through drops, Black Friday, and peak sales, with apps, checkout, and integrations watched so revenue never stalls.',
    alsoFor: [ind.saas, ind.fintech, ind.logistics],
    outcome: 'Fewer incidents, and headroom for growth.',
  },
  {
    id: 'technology-modernization',
    title: 'Technology Modernization',
    when: 'An aging system slows every release, and a full rewrite feels too risky.',
    copy: 'We assess what you have, map a step-by-step path forward, and migrate in small releases while the business keeps running. That includes moving to cloud regions in the US, UK, or EU when data has to stay where your customers are.',
    points: ['Legacy assessment and roadmap', 'Incremental refactoring and rewrites', 'Cloud and framework migration', 'Lower technical debt and risk'],
    d2c: 'Replatforming from Magento, WooCommerce, or a custom cart to Shopify, Shopify Plus, or headless commerce, with SEO, orders, and customer data carried over.',
    alsoFor: [ind.fintech, ind.health, ind.services],
    outcome: 'A modern stack, with no big-bang cutover.',
  },
  {
    id: 'product-development',
    title: 'Product Development',
    when: 'You have a product idea or an early MVP and need it in front of real users fast.',
    copy: 'One senior team takes you from discovery to a production release, then improves the product from real usage. We work with founders and product teams across North America, the UK, Europe, and beyond, on your working hours.',
    points: ['Discovery and product direction', 'Rapid prototyping and MVPs', 'Iterative delivery to production', 'Analytics-informed iteration'],
    d2c: 'Custom Shopify apps, subscription and loyalty features, product configurators, and mobile shopping apps that give your brand something competitors cannot copy.',
    alsoFor: [ind.saas, ind.health, ind.services],
    outcome: 'A shipped product, not a slide deck.',
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering & Analytics',
    when: 'Your numbers live in five tools and nobody agrees on which one is right.',
    copy: 'We build the pipelines, warehouse, and dashboards that give your team one trusted view of the business. Personal data is handled in line with GDPR, UK GDPR, and CCPA, so the same setup works for customers in Europe, the UK, and the US.',
    points: ['Ingestion and ETL/ELT pipelines', 'Warehouses and lakehouse modeling', 'Dashboards and self-serve analytics', 'Data quality, lineage, and governance'],
    d2c: 'Shopify, ads, email, and marketplace data in one place, so you can see CAC, LTV, repeat rate, and contribution margin by channel and by country.',
    alsoFor: [ind.fintech, ind.logistics, ind.saas],
    outcome: 'Reports people trust, refreshed on schedule.',
  },
]

// Countries we deliver to, listed in the Service schema on /services.
export const servedCountries = ['United States', 'Canada', 'United Kingdom', 'Ireland', 'Germany', 'France', 'Netherlands', 'Spain', 'Sweden', 'United Arab Emirates', 'Saudi Arabia', 'Australia', 'New Zealand', 'India', 'Singapore']

export const processSteps = [['01','Understand','We start with the business problem.'],['02','Architect','We define the right technical direction.'],['03','Build','We work in focused, visible iterations.'],['04','Ship','We test, deploy, document, and hand over properly.'],['05','Improve','We optimize based on real-world feedback.']]
// Technology stack on /services, grouped the way buyers scan for it. `icon` is a
// logo file in /public/tech (Simple Icons, CC0; AWS, Azure, C# from Devicon, MIT);
// items without one show a lettered badge.
export type TechItem = { name: string; icon?: string }
export const techStack: { group: string; items: TechItem[] }[] = [
  { group: 'Front-End', items: [{ name: 'TypeScript', icon: 'typescript' }, { name: 'JavaScript', icon: 'javascript' }, { name: 'React', icon: 'react' }, { name: 'Next.js', icon: 'nextdotjs' }, { name: 'Vue.js', icon: 'vuedotjs' }, { name: 'Svelte', icon: 'svelte' }, { name: 'Tailwind CSS', icon: 'tailwindcss' }] },
  { group: 'Back-End', items: [{ name: 'Node.js', icon: 'nodedotjs' }, { name: 'NestJS', icon: 'nestjs' }, { name: 'Python', icon: 'python' }, { name: 'Django', icon: 'django' }, { name: 'FastAPI', icon: 'fastapi' }, { name: 'Go', icon: 'go' }, { name: 'Rust', icon: 'rust' }, { name: 'Java', icon: 'openjdk' }, { name: 'Spring Boot', icon: 'springboot' }, { name: '.NET', icon: 'dotnet' }, { name: 'C#', icon: 'csharp' }, { name: 'PHP', icon: 'php' }, { name: 'Ruby on Rails', icon: 'rubyonrails' }, { name: 'GraphQL', icon: 'graphql' }, { name: 'gRPC' }] },
  { group: 'Mobile', items: [{ name: 'React Native', icon: 'react' }, { name: 'Flutter', icon: 'flutter' }, { name: 'Swift & SwiftUI', icon: 'swift' }, { name: 'Kotlin', icon: 'kotlin' }] },
  { group: 'Commerce & CMS', items: [{ name: 'Shopify', icon: 'shopify' }, { name: 'Strapi', icon: 'strapi' }, { name: 'Fynd' }] },
  { group: 'Databases & Data', items: [{ name: 'PostgreSQL', icon: 'postgresql' }, { name: 'MySQL', icon: 'mysql' }, { name: 'MongoDB', icon: 'mongodb' }, { name: 'Redis', icon: 'redis' }, { name: 'Elasticsearch', icon: 'elasticsearch' }, { name: 'Kafka', icon: 'apachekafka' }, { name: 'Snowflake', icon: 'snowflake' }, { name: 'Airflow', icon: 'apacheairflow' }] },
  { group: 'Cloud & DevOps', items: [{ name: 'AWS', icon: 'aws' }, { name: 'Google Cloud', icon: 'googlecloud' }, { name: 'Microsoft Azure', icon: 'azure' }, { name: 'Docker', icon: 'docker' }, { name: 'Kubernetes', icon: 'kubernetes' }, { name: 'Terraform', icon: 'terraform' }, { name: 'Vercel', icon: 'vercel' }, { name: 'CI/CD' }] },
  { group: 'AI & Machine Learning', items: [{ name: 'OpenAI' }, { name: 'Anthropic', icon: 'anthropic' }, { name: 'LangChain', icon: 'langchain' }, { name: 'LlamaIndex' }, { name: 'Hugging Face', icon: 'huggingface' }, { name: 'PyTorch', icon: 'pytorch' }, { name: 'MCP', icon: 'modelcontextprotocol' }, { name: 'Vector databases' }, { name: 'RAG' }] },
]

export type Pillar = { tab: string; eyebrow: string; title: string; copy: string; points: string[]; href: string }

export const pillars: Pillar[] = [
  {
    tab: 'AI Agents',
    eyebrow: 'AI AGENTS & AGENTIC AUTOMATION',
    title: 'AI agents that do real work, with a person in control.',
    copy: 'Agents, copilots, and retrieval (RAG) systems on OpenAI, Anthropic, and open models, built to run in production. Every one ships with evals, guardrails, and logging so you can see what it did and why.',
    points: ['Autonomous & multi-agent systems', 'RAG & retrieval pipelines', 'Copilots & tool-use (MCP)', 'Workflow & process automation', 'Evals, guardrails & observability'],
    href: '/solutions/ai-automation',
  },
  {
    tab: 'Software Engineering',
    eyebrow: 'SOFTWARE ENGINEERING',
    title: 'Web software that holds up as you grow.',
    copy: 'SaaS platforms, internal tools, APIs, and backends. The same engineers handle product, frontend, backend, and deployment, so nothing gets lost between teams.',
    points: ['SaaS platforms & web apps', 'APIs & backend systems', 'Third-party integrations', 'Enterprise systems', 'Modernization & refactoring'],
    href: '/solutions/software-engineering',
  },
  {
    tab: 'Mobile Engineering',
    eyebrow: 'MOBILE ENGINEERING',
    title: 'Mobile apps people actually want to use.',
    copy: 'iOS and Android apps, cross-platform or native, connected to the APIs, sign-in, and payments behind them, and taken all the way through app store release.',
    points: ['React Native & Flutter', 'Native iOS & Android', 'API integration & auth', 'Payments & notifications', 'App store deployment'],
    href: '/solutions/mobile',
  },
  {
    tab: 'Cloud & DevOps',
    eyebrow: 'CLOUD & DEVOPS',
    title: 'Infrastructure that keeps your product moving.',
    copy: 'Cloud setup, deployment pipelines, and monitoring built around your product, so shipping a change is quick, safe, and repeatable.',
    points: ['AWS & Azure architecture', 'CI/CD pipelines', 'Infrastructure automation', 'Monitoring & observability', 'Security & scaling'],
    href: '/solutions/cloud-devops',
  },
]

/* ── Industries & Domains ──────────────────────────────────────────────── */

export const industryLinks = [
  { title: 'D2C & E-commerce Brands', href: '/d2c', copy: 'Shopify and headless storefronts, conversion, retention, and AI built for direct-to-consumer growth.' },
  { title: 'Fintech & Financial Services', href: '/industries/fintech', copy: 'Secure, compliant payment platforms, trading tools, dashboards, and financial integrations.' },
  { title: 'Healthcare & Health Tech', href: '/industries/healthcare', copy: 'HIPAA-aware systems, patient platforms, and clinical workflows built on privacy by design.' },
  { title: 'SaaS & Startups', href: '/industries/saas-startups', copy: 'Multi-tenant product platforms and MVPs built to launch fast and scale cleanly.' },
  { title: 'Logistics & Supply Chain', href: '/industries/logistics', copy: 'Tracking, routing, and automation that removes operational friction end to end.' },
  { title: 'Professional Services', href: '/industries/professional-services', copy: 'Client portals, workflow automation, and AI copilots for expert-led teams.' },
]

export type Industry = {
  title: string
  copy: string
  eyebrow: string
  seoTitle: string
  seoDescription: string
  items: string[]
  sections: [string, string][]
  outcomesTitle: string
  outcomesCopy: string
  outcomes: string[]
}

export const industryData: Record<string, Industry> = {
  fintech: {
    title: 'Fintech software built for trust, compliance, and scale.',
    copy: 'We build secure financial products—payment platforms, lending tools, trading dashboards, and banking integrations—where correctness, auditability, and regulatory compliance are engineered in from the first commit, not bolted on before launch.',
    eyebrow: 'FINTECH & FINANCIAL SERVICES',
    seoTitle: 'Fintech Software Development & Payments',
    seoDescription: 'Fintech software development by senior engineers: secure payment platforms, lending and trading systems, banking API integrations, and compliant dashboards.',
    items: ['Payment platforms', 'Lending & underwriting', 'Trading & investing tools', 'Banking API integrations', 'KYC / AML workflows', 'Fraud detection', 'Financial dashboards', 'Ledger & reconciliation', 'PCI-DSS compliance', 'Open banking', 'Wallets & payouts', 'Regulatory reporting'],
    sections: [
      ['What we build', 'Payment and payout platforms, lending and underwriting engines, trading and portfolio tools, and the banking, card, and ledger integrations behind them—engineered for accuracy and auditability.'],
      ['Security & compliance first', 'PCI-DSS-aware architecture, encryption in transit and at rest, least-privilege access, and full audit trails, so security reviews and regulatory obligations are met by design rather than patched later.'],
      ['Integrations that matter', 'Stripe, Plaid, and core banking, card, KYC/AML, and open-banking providers connected cleanly, with reconciliation and idempotency handled so money movement stays correct under real-world failure.'],
      ['AI where it earns trust', 'Fraud detection, document intelligence, and financial copilots built with guardrails, explainability, and human-in-the-loop review—so automation supports decisions without becoming a black box.'],
    ],
    outcomesTitle: 'What you get from a fintech engagement.',
    outcomesCopy: 'A financial system you can defend in a security review and an audit—not just demo to investors.',
    outcomes: ['An architecture designed around correctness, idempotency, and auditability of every transaction', 'Security controls and access boundaries mapped to PCI-DSS and your regulatory scope', 'Clean integrations with payment, banking, and KYC/AML providers, with reconciliation built in', 'Fraud and risk tooling with explainable, human-reviewable decisions', 'Complete audit logging so compliance and disputes are traceable end to end', 'Documentation your compliance, security, and finance teams can actually rely on'],
  },
  healthcare: {
    title: 'Healthcare software that respects patients, privacy, and clinical reality.',
    copy: 'We build health-tech platforms—patient portals, telehealth, clinical tools, and data systems—where privacy, reliability, and the way clinicians actually work come first. HIPAA-aware architecture and interoperability are part of the design, not a late-stage scramble.',
    eyebrow: 'HEALTHCARE & HEALTH TECH',
    seoTitle: 'Healthcare Software Development (HIPAA)',
    seoDescription: 'HIPAA-aware healthcare software development: patient portals, telehealth platforms, clinical workflow tools, and EHR/FHIR integrations by senior engineers.',
    items: ['Patient portals', 'Telehealth platforms', 'Clinical workflow tools', 'EHR / EMR integration', 'HL7 & FHIR', 'HIPAA-aware architecture', 'Scheduling & intake', 'Remote monitoring', 'Health data pipelines', 'Care coordination', 'Medical device backends', 'Analytics & reporting'],
    sections: [
      ['What we build', 'Patient portals, telehealth and remote-monitoring platforms, clinical and care-coordination tools, and the secure data pipelines and integrations that connect them to the systems providers already use.'],
      ['Privacy by design', 'HIPAA-aware architecture with encryption, strict access control, audit logging, and data-minimization—so protected health information is safeguarded structurally, not by policy alone.'],
      ['Interoperability', 'HL7, FHIR, and EHR/EMR integrations that let your product exchange data with existing clinical systems instead of becoming another isolated island of information.'],
      ['Built for clinical workflows', 'We design around how clinicians and patients actually behave—reducing clicks, respecting real care pathways, and keeping the system reliable when it matters most.'],
    ],
    outcomesTitle: 'What you get from a healthcare engagement.',
    outcomesCopy: 'A health product that clears a privacy review and fits the way care is actually delivered.',
    outcomes: ['HIPAA-aware architecture with encryption, access control, and full audit logging', 'EHR/EMR interoperability via HL7 and FHIR, not a walled-off data silo', 'Workflows designed around real clinical and patient behavior, validated early', 'A reliability and data-integrity plan for systems people depend on', 'Clear separation and handling of PHI across every environment', 'Documentation your compliance and clinical stakeholders can review with confidence'],
  },
  'saas-startups': {
    title: 'SaaS platforms and MVPs built to launch fast and scale cleanly.',
    copy: 'We help founders and product teams turn an idea into a real, revenue-ready SaaS product—multi-tenant architecture, billing, auth, and the core features that matter—shipped quickly without the technical debt that stalls the next round of growth.',
    eyebrow: 'SAAS & STARTUPS',
    seoTitle: 'SaaS & Startup MVP Development',
    seoDescription: 'SaaS and startup MVP development: multi-tenant platforms, subscription billing, authentication, and product engineering built to launch fast and scale.',
    items: ['MVP development', 'Multi-tenant SaaS', 'Subscription billing', 'Authentication & SSO', 'Admin & analytics dashboards', 'Usage metering', 'Role-based access', 'API & integrations', 'Onboarding flows', 'Feature flags', 'Scalable architecture', 'Product analytics'],
    sections: [
      ['What we build', 'End-to-end SaaS products: multi-tenant platforms, subscription billing, authentication and SSO, admin and analytics dashboards, and the APIs and integrations customers expect.'],
      ['Ship the MVP that proves it', 'We scope to the smallest product that validates the business, ship it fast, and keep the architecture clean enough to build on—so early speed does not become next year’s rewrite.'],
      ['Built to scale with revenue', 'Multi-tenancy, metering, and infrastructure sized to real usage, with a documented path to scale so growth is an upgrade, not an emergency.'],
      ['Founder-friendly delivery', 'Direct access to senior engineers, visible milestones, and honest tradeoff conversations—so a lean team can move fast without flying blind.'],
    ],
    outcomesTitle: 'What you get from a SaaS engagement.',
    outcomesCopy: 'A product you can sell and keep building on—not a demo that collapses under the first ten paying customers.',
    outcomes: ['A launched MVP scoped around what actually validates the business', 'Multi-tenant architecture with clean data isolation between customers', 'Subscription billing, authentication, and access control wired to real providers', 'An admin and analytics layer so you can see what users actually do', 'A codebase clean enough to raise on and hire into, not rewrite', 'A clear path to scale infrastructure as paying customers grow'],
  },
  logistics: {
    title: 'Logistics and supply-chain software that removes operational friction.',
    copy: 'We build the tracking, routing, and automation systems that keep operations moving—real-time visibility, dispatch and fleet tools, warehouse and inventory systems, and the integrations that connect a fragmented supply chain into one clear picture.',
    eyebrow: 'LOGISTICS & SUPPLY CHAIN',
    seoTitle: 'Logistics & Supply Chain Software Development',
    seoDescription: 'Logistics software development: real-time shipment tracking, route optimization, fleet and dispatch tools, warehouse systems, and operations automation.',
    items: ['Real-time tracking', 'Route optimization', 'Fleet management', 'Dispatch systems', 'Warehouse management', 'Inventory systems', 'Order & shipment management', 'Carrier integrations', 'Telematics & IoT', 'Operations dashboards', 'Workflow automation', 'Predictive ETA'],
    sections: [
      ['What we build', 'Real-time tracking and visibility platforms, route and dispatch optimization, fleet and warehouse management, and the carrier, telematics, and ERP integrations that tie operations together.'],
      ['Visibility across the chain', 'One accurate, real-time picture of shipments, inventory, and assets—so decisions are made on live data instead of stale spreadsheets and phone calls.'],
      ['Automation that removes friction', 'We automate the repetitive coordination—dispatch, status updates, exceptions, and reordering—so your team spends time on problems, not data entry.'],
      ['Built for the field', 'Reliable mobile and offline-tolerant tools for drivers and warehouse staff, plus dashboards that give operations and management the control they need.'],
    ],
    outcomesTitle: 'What you get from a logistics engagement.',
    outcomesCopy: 'One live, accurate view of your operation—and automation that gives your team hours back.',
    outcomes: ['Real-time visibility into shipments, inventory, and assets in one place', 'Route, dispatch, or warehouse optimization tuned to your actual constraints', 'Automation of the repetitive coordination work that eats operational time', 'Integrations across carriers, telematics, ERP, and existing systems', 'Reliable field-facing tools for drivers and warehouse staff', 'Operations dashboards that turn raw activity into decisions'],
  },
  'professional-services': {
    title: 'Software and AI copilots for expert-led professional teams.',
    copy: 'We build the client portals, workflow automation, and AI copilots that let professional-services firms—legal, accounting, consulting, agencies—scale their expertise without scaling headcount, turning manual, document-heavy work into leverage.',
    eyebrow: 'PROFESSIONAL SERVICES',
    seoTitle: 'Software & AI for Professional Services Firms',
    seoDescription: 'Custom software for legal, accounting, and consulting firms: client portals, document automation, practice-management tools, and AI copilots.',
    items: ['Client portals', 'Workflow automation', 'Document automation', 'AI copilots & assistants', 'Practice management', 'Time & billing', 'Knowledge retrieval (RAG)', 'Proposal & contract tools', 'Reporting dashboards', 'CRM integration', 'e-Signature & intake', 'Compliance workflows'],
    sections: [
      ['What we build', 'Client portals, practice-management and billing tools, document and workflow automation, and AI copilots that put a firm’s own knowledge and process to work.'],
      ['Turn expertise into leverage', 'We automate the repetitive, document-heavy work—intake, drafting, review, reporting—so senior people spend time on judgment, not busywork.'],
      ['AI grounded in your knowledge', 'RAG-based copilots and assistants built on your own documents, precedents, and processes, with guardrails and human review—so answers reflect your firm, not a generic model.'],
      ['Client-facing polish', 'Portals and workflows that make the client experience feel organized and premium, reflecting the quality of the advice behind them.'],
    ],
    outcomesTitle: 'What you get from a professional-services engagement.',
    outcomesCopy: 'Systems that let your best people do more of what only they can do.',
    outcomes: ['A client portal that makes the engagement feel organized and premium', 'Automation of the document-heavy, repetitive work that consumes billable hours', 'AI copilots grounded in your own knowledge, with human-in-the-loop review', 'Practice, billing, and reporting tools tailored to how your firm operates', 'Integrations with the CRM, e-signature, and tools you already use', 'A system your team adopts because it removes friction, not adds it'],
  },
}

export const siteOverview = [
  { label: 'D2C BRANDS', title: 'Our focus: brands that sell direct.', copy: 'Storefronts, conversion, retention, and AI for D2C brands that want to own their growth.', href: '/d2c', cta: 'See D2C' },
  { label: 'SOLUTIONS', title: 'Technology matched to the problem, not the trend.', copy: 'How we pick the right architecture—AI, software, mobile, or cloud—based on the outcome you actually need.', href: '/solutions', cta: 'See solutions' },
  { label: 'SERVICES', title: 'The full engineering menu, end to end.', copy: 'Every service we offer, from AI agents to backend systems to DevOps, laid out in one place.', href: '/services', cta: 'See services' },
  { label: 'APPROACH', title: 'A delivery process built to stay honest.', copy: 'The five stages we run every engagement through, and how we keep communication clear along the way.', href: '/about#method', cta: 'See our approach' },
  { label: 'WORK', title: 'The kinds of problems we take on.', copy: 'The D2C, AI, SaaS, and mobile engagements we deliver, and the stack behind each one.', href: '/work', cta: 'See our work' },
  { label: 'RECRUITMENT', title: 'Need to grow your own team instead?', copy: 'How we help you hire vetted software, AI, and cloud talent—permanent, contract, or contract-to-hire.', href: '/recruitment', cta: 'See recruitment' },
  { label: 'ABOUT', title: 'Who is actually behind the work.', copy: 'The team, the standards, and the reasoning behind how Arcvel operates as a partner.', href: '/about', cta: 'See about us' },
]

export const serviceFaqs: [string, string][] = [
  ['What technologies and programming languages do you work with?', 'A broad, modern stack: TypeScript, JavaScript, Python, Go, Rust, Java, Kotlin, and Swift, with frameworks like React, Next.js, Node.js, Django, and FastAPI. We choose the right tool for the problem rather than forcing a single stack.'],
  ['How large is your engineering team, and how do you staff projects?', 'We are a collective of senior engineers across frontend, backend, mobile, AI, data, and DevOps. We staff each project with the specific specialists it needs—no junior bench, no unnecessary layers.'],
  ['How does an engagement with your team start?', 'With a short technical conversation to understand the problem, followed by a scoped proposal covering architecture, timeline, and cost before any work begins.'],
  ['Do you work with fixed-scope projects or long-term teams?', 'Both. We support fixed-scope projects, dedicated engineering teams, staff augmentation, and long-term partnerships depending on what your product needs.'],
  ['Can you modernize or maintain an existing system instead of building from scratch?', 'Yes. Technology modernization, maintenance, and scaling existing systems are core parts of our software engineering services.'],
  ['Do you work with clients in the US, UK, and Europe?', 'Yes. We build software for companies in the United States, Canada, the United Kingdom, the European Union, the Middle East, Australia, and Asia. Engagements run remotely, with a set daily overlap with your working hours.'],
  ['How do you handle time zone differences?', 'We agree a daily overlap window for calls and reviews, and keep everything else in writing: tickets, pull requests, and short progress notes. Work keeps moving outside your hours, and nothing waits on a meeting.'],
  ['Do your builds meet GDPR, UK GDPR, and CCPA requirements?', 'We design data flows with GDPR, UK GDPR, and CCPA in mind from day one: data minimisation, consent, access controls, and cloud regions in the US, UK, or EU where your data needs to stay. Your legal team signs off on the final policies.'],
]

/* ── D2C brands (primary focus) ────────────────────────────────────────── */

export const d2cPillars: Pillar[] = [
  {
    tab: 'Storefront',
    eyebrow: 'SHOPIFY & HEADLESS STOREFRONTS',
    title: 'A storefront that loads fast and sells.',
    copy: 'Shopify, Shopify Plus, Fynd, and custom headless builds—themes, sections, apps, and extensions shaped around your brand, not a template everyone else is using.',
    points: ['Shopify & Shopify Plus builds', 'Fynd themes & extensions', 'Headless (Hydrogen / Next.js)', 'Platform migrations', 'Core Web Vitals tuning'],
    href: '/d2c#storefront',
  },
  {
    tab: 'Conversion',
    eyebrow: 'CONVERSION & CHECKOUT',
    title: 'More of your paid traffic turned into orders.',
    copy: 'We find and fix what leaks revenue—slow PDPs, clumsy carts, checkout friction, weak search—and measure every change against real conversion, not opinion.',
    points: ['PDP, cart & checkout optimisation', 'COD → prepaid & RTO reduction', 'Search, filtering & merchandising', 'A/B testing & analytics setup', 'Page speed audits'],
    href: '/d2c#conversion',
  },
  {
    tab: 'Retention',
    eyebrow: 'RETENTION & LIFETIME VALUE',
    title: 'Customers who come back without another ad.',
    copy: 'Subscriptions, loyalty, reviews, and lifecycle messaging wired to clean customer data—so repeat revenue grows instead of CAC.',
    points: ['Subscriptions & replenishment', 'Loyalty, rewards & referrals', 'Email, SMS & WhatsApp automation', 'Reviews & UGC', 'Customer data & segmentation'],
    href: '/d2c#retention',
  },
  {
    tab: 'AI for Commerce',
    eyebrow: 'AI FOR D2C',
    title: 'AI that sells, supports, and saves your team hours.',
    copy: 'Shopping assistants, support agents that resolve WISMO and returns, product-content generation, and personalised recommendations—built on your catalogue and policies, with guardrails.',
    points: ['AI shopping assistants', 'Support agents (WISMO, returns)', 'Product copy & catalogue enrichment', 'Personalised recommendations', 'Demand & inventory forecasting'],
    href: '/d2c#ai',
  },
  {
    tab: 'Operations',
    eyebrow: 'OPERATIONS & INTEGRATIONS',
    title: 'Orders, inventory, and data that stay in sync.',
    copy: 'Connect store, marketplaces, ERP, warehouse, shipping, and finance so stock is right, orders flow, and dashboards tell the truth.',
    points: ['ERP, WMS & 3PL integrations', 'Marketplace & quick-commerce sync', 'Shipping & returns automation', 'Unified sales dashboards', 'Custom internal tools'],
    href: '/d2c#operations',
  },
]

// The commerce platforms we specialise in — shown on the home page and /d2c.
export const d2cPlatforms = [
  { label: 'SHOPIFY & SHOPIFY PLUS', title: 'Shopify', id: 'shopify', copy: 'Custom themes and sections, Shopify apps, checkout extensions, Shopify Functions, and Plus migrations, built to load fast and convert.', href: '/d2c#shopify', cta: 'Shopify expertise', points: ['Custom themes & sections', 'Shopify apps', 'Checkout extensions', 'Shopify Functions', 'Shopify Plus migrations'] },
  { label: 'STRAPI HEADLESS CMS', title: 'Strapi', id: 'strapi', copy: 'Content models, editorial workflows, and APIs on Strapi, paired with Shopify or a custom backend so marketing can publish without a developer.', href: '/d2c#strapi', cta: 'Strapi expertise', points: ['Content modeling', 'Editorial workflows', 'Shopify + Strapi storefronts', 'Custom plugins & APIs'] },
  { label: 'FYND PLATFORM', title: 'Fynd', id: 'fynd', copy: 'FDK React themes, Fynd extensions, Storefront GraphQL, and omnichannel setups that connect your store, marketplaces, and stores in one system.', href: '/d2c#fynd', cta: 'Fynd expertise', points: ['FDK React themes', 'Fynd extensions', 'Storefront GraphQL', 'Omnichannel setups'] },
  { label: 'CUSTOM & HEADLESS', title: 'Custom commerce', id: 'custom-commerce', copy: 'Headless storefronts on Next.js or Hydrogen, custom checkout and OMS, and integrations built when an off-the-shelf theme can no longer keep up.', href: '/d2c#custom-commerce', cta: 'Custom builds', points: ['Headless on Next.js', 'Shopify Hydrogen', 'Custom checkout & OMS', 'Commerce integrations'] },
]

// D2C vocabulary, grouped — proof we speak the language, not just the stack.
export const d2cFluency: [string, string[]][] = [
  ['Platforms', ['Shopify', 'Shopify Plus', 'Strapi', 'Fynd Platform', 'FDK themes & extensions', 'Hydrogen', 'Next.js headless']],
  ['Metrics we move', ['Conversion rate', 'AOV', 'CAC', 'LTV', 'Repeat rate', 'RTO %', 'Core Web Vitals']],
  ['Storefront & checkout', ['PDP & PLP', 'Cart & checkout', 'COD → prepaid', 'Bundles & upsells', 'Search & filters', 'One-click checkout']],
  ['Retention', ['Subscriptions', 'Loyalty & rewards', 'Reviews & UGC', 'Email, SMS & WhatsApp', 'Segmentation', 'Win-back flows']],
  ['Operations', ['OMS', 'WMS & 3PL', 'ERP sync', 'Marketplaces', 'Shipping aggregators', 'Returns & exchanges']],
]

export const d2cProblems: [string, string][] = [
  ['Rising CAC, flat conversion', 'Paid traffic gets more expensive every quarter. A faster store and a smoother checkout make every rupee and dollar of ad spend work harder.'],
  ['A store that slows down the brand', 'Theme limits, app bloat, and slow pages hold back launches and campaigns. We rebuild or go headless where it pays off—and only there.'],
  ['One-time buyers', 'Most D2C revenue should come from repeat customers. We build the subscription, loyalty, and lifecycle systems that make that happen.'],
  ['Operations held together by spreadsheets', 'Inventory drift between store, marketplaces, and warehouse costs orders and margin. We connect the systems so they agree.'],
  ['Sale-day outages', 'A big drop or festive sale should be your best day, not your worst. We load-test and architect for the spike before it arrives.'],
  ['Support that does not scale', '“Where is my order?” tickets swamp small teams. AI support agents resolve the routine ones and hand off the rest with context.'],
]

export const d2cFaqs: [string, string][] = [
  ['Which commerce platforms do you work with?', 'Shopify and Shopify Plus, Strapi as a headless CMS, Fynd, and fully custom or headless builds on Next.js or Hydrogen. We recommend the platform that fits your catalogue, channels, and growth stage—and go custom only when the business case is clear.'],
  ['Do you build on Fynd?', 'Yes. We build FDK React themes, Fynd extensions, and Storefront GraphQL integrations, and set up Fynd for omnichannel brands selling across their own store, marketplaces, and physical stores.'],
  ['We already have a store. Can you improve it rather than rebuild?', 'Yes, and that is usually where we start: a performance and conversion audit, then a prioritised list of fixes ranked by expected revenue impact. Rebuilds are a last resort, not a default.'],
  ['Can you help with retention, not just the website?', 'Yes. We build and integrate subscriptions, loyalty, reviews, and email/SMS/WhatsApp automation, and connect them to clean customer data so lifecycle campaigns actually target the right people.'],
  ['Can you help us sell internationally, in the US, UK, and Europe?', 'Yes. We set up multi-currency pricing, local languages, duties and taxes, regional shipping, and local payment methods with Shopify Markets or a headless build, for D2C brands selling in the US, UK, EU, India, the Middle East, and Australia.'],
  ['Will our store survive a big sale or product drop?', 'That is a core design goal. We load-test before major campaigns, tune caching and checkout, and make sure inventory and order systems stay correct under peak traffic.'],
]

/* ── Recruitment / Talent ──────────────────────────────────────────────── */

export const recruitmentModels = [
  { title: 'Permanent / Direct Hire', label: 'STAFFING MODEL', copy: 'We recruit and vet full-time engineers, product, and leadership hires who join your team directly—backed by a replacement guarantee.' },
  { title: 'Contract Staffing', label: 'STAFFING MODEL', copy: 'On-demand specialists for defined projects. We handle payroll, benefits, taxes, and compliance so you carry none of the employer liability.' },
  { title: 'Contract-to-Hire', label: 'STAFFING MODEL', copy: 'Evaluate talent on real work before committing. Start on contract, convert to permanent when the fit is proven—low risk, high confidence.' },
  { title: 'Dedicated Squads', label: 'STAFFING MODEL', copy: 'A ready-assembled, senior team embedded with your organization when you need capacity and velocity without a long hiring cycle.' },
]

export const recruitmentRoles: [string, string[]][] = [
  ['Software Engineering', ['Frontend', 'Backend', 'Full-Stack', 'Mobile (iOS/Android)', 'Staff & Principal', 'Tech Leads']],
  ['AI, Data & ML', ['ML Engineers', 'Data Scientists', 'Data Engineers', 'MLOps', 'AI Product', 'Analytics']],
  ['Cloud, DevOps & Security', ['DevOps', 'SRE', 'Cloud Architects', 'Platform Engineers', 'Security Engineers', 'Infrastructure']],
  ['Product & Design', ['Product Managers', 'Product Designers', 'UX Researchers', 'Delivery Leads', 'Scrum Masters', 'BAs']],
  ['Engineering Leadership', ['CTO & VP Engineering', 'Engineering Managers', 'Directors', 'Heads of Product', 'Architects', 'Fractional CTOs']],
  ['QA & Support', ['QA Automation', 'SDET', 'Manual QA', 'Release Engineers', 'Support Engineers', 'DevRel']],
]

// Open positions on /recruitment#roles: early-career roles (0–3 years; at least
// 1 year for full-stack, AI, data, and DevOps),
// each with responsibilities, technical and soft skills, and the experience we look for.
export type Position = { team: string; title: string; experience: string; summary: string; responsibilities: string[]; technical: string[]; soft: string[]; experienceNote: string }
export const recruitmentPositions: Position[] = [
  {
    team: 'Software Engineering', title: 'Shopify Developer', experience: '0–2 years',
    summary: 'Build and improve Shopify storefronts for D2C brands in India, the US, the UK, and Europe.',
    responsibilities: ['Build custom themes, sections, and blocks in Liquid', 'Turn Figma designs into fast, responsive store pages', 'Set up and customise Shopify apps, metafields, and checkout extensions', 'Fix page speed and Core Web Vitals issues'],
    technical: ['Shopify Liquid', 'HTML & CSS', 'JavaScript', 'Shopify CLI', 'Git', 'Theme App Extensions'],
    soft: ['Eye for design detail', 'Clear written updates', 'Owns tasks end to end'],
    experienceNote: 'Freshers welcome with a live Shopify store or theme in your portfolio. Up to 2 years of e-commerce work is a plus.',
  },
  {
    team: 'Software Engineering', title: 'Frontend Developer', experience: '0–2 years',
    summary: 'Build web interfaces in React and Next.js for storefronts, dashboards, and SaaS products.',
    responsibilities: ['Build reusable React components from designs', 'Connect pages to APIs and handle loading and error states', 'Keep pages fast, accessible, and responsive', 'Write tests for important user flows'],
    technical: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'REST & GraphQL', 'Git'],
    soft: ['Attention to detail', 'Asks good questions', 'Takes feedback well'],
    experienceNote: 'Freshers with strong projects are welcome. Internship or up to 2 years of React work helps.',
  },
  {
    team: 'Software Engineering', title: 'Backend Developer', experience: '0–3 years',
    summary: 'Design and build the APIs, services, and integrations behind our clients’ products.',
    responsibilities: ['Build and document REST and GraphQL APIs', 'Design database tables and write efficient queries', 'Integrate payment, shipping, and third-party APIs', 'Add logging, tests, and error handling to services'],
    technical: ['Node.js or Python', 'PostgreSQL', 'Redis', 'REST APIs', 'Docker', 'Git'],
    soft: ['Structured problem solving', 'Clear documentation', 'Reliable with deadlines'],
    experienceNote: '0–3 years building backend services. Freshers with solid backend projects can apply.',
  },
  {
    team: 'Software Engineering', title: 'Full-Stack Developer', experience: '1–3 years',
    summary: 'Ship complete features across the frontend, backend, and database.',
    responsibilities: ['Build features end to end, from UI to database', 'Work directly with clients to clarify requirements', 'Review code and keep the codebase clean', 'Deploy and monitor releases'],
    technical: ['React & Next.js', 'Node.js', 'TypeScript', 'PostgreSQL or MongoDB', 'AWS or Vercel', 'CI/CD basics'],
    soft: ['Ownership', 'Communicates with clients', 'Comfortable with change'],
    experienceNote: 'At least 1 year of full-stack work, up to 3 years, with features you can walk us through.',
  },
  {
    team: 'Software Engineering', title: 'Mobile App Developer', experience: '0–2 years',
    summary: 'Build iOS and Android apps for shopping, loyalty, and operations.',
    responsibilities: ['Build screens and flows in React Native or Flutter', 'Connect apps to APIs, sign-in, and payments', 'Test on real devices and fix crashes', 'Help with App Store and Google Play releases'],
    technical: ['React Native or Flutter', 'TypeScript or Dart', 'REST APIs', 'Push notifications', 'Git'],
    soft: ['User empathy', 'Patience with debugging', 'Clear communication'],
    experienceNote: 'Freshers with a published or demo app are welcome. Up to 2 years of mobile work helps.',
  },
  {
    team: 'AI, Data & ML', title: 'AI / ML Engineer', experience: '1–2 years',
    summary: 'Build AI agents, RAG pipelines, and LLM features that run in production.',
    responsibilities: ['Build LLM features with prompts, tools, and retrieval', 'Prepare and clean data for models', 'Write evaluations to measure quality', 'Work with engineers to ship AI features safely'],
    technical: ['Python', 'OpenAI & Anthropic APIs', 'LangChain or LlamaIndex', 'Vector databases', 'FastAPI', 'SQL'],
    soft: ['Curiosity', 'Careful testing', 'Explains results simply'],
    experienceNote: 'At least 1 year of ML or LLM work, up to 2 years. Production AI features are a strong plus.',
  },
  {
    team: 'AI, Data & ML', title: 'Data Engineer', experience: '1–3 years',
    summary: 'Build the pipelines and warehouses that give D2C brands and product teams reliable numbers.',
    responsibilities: ['Build ETL/ELT pipelines from Shopify, ads, and app data', 'Model data in the warehouse', 'Monitor data quality and fix broken pipelines', 'Support analysts with clean datasets'],
    technical: ['SQL', 'Python', 'dbt', 'Airflow', 'Snowflake or BigQuery', 'Git'],
    soft: ['Precision', 'Documents as they go', 'Works well across teams'],
    experienceNote: 'At least 1 year in data engineering or analytics engineering, up to 3 years. Strong SQL is a must.',
  },
  {
    team: 'AI, Data & ML', title: 'Data Analyst', experience: '1–2 years',
    summary: 'Turn store, marketing, and product data into insights clients act on.',
    responsibilities: ['Build dashboards for sales, CAC, LTV, and retention', 'Answer business questions with SQL', 'Find trends and explain them in plain words', 'Check data for errors before it is shared'],
    technical: ['SQL', 'Excel or Google Sheets', 'Looker Studio or Metabase', 'GA4', 'Python basics'],
    soft: ['Storytelling with data', 'Business sense', 'Attention to detail'],
    experienceNote: 'At least 1 year in an analytics role, up to 2 years. E-commerce or marketing data experience is a plus.',
  },
  {
    team: 'Cloud & DevOps', title: 'DevOps Engineer', experience: '1–3 years',
    summary: 'Set up the cloud, pipelines, and monitoring that keep releases safe.',
    responsibilities: ['Build and maintain CI/CD pipelines', 'Manage cloud infrastructure with Terraform', 'Set up monitoring, logging, and alerts', 'Help teams fix production issues'],
    technical: ['AWS', 'Docker', 'Linux', 'GitHub Actions', 'Terraform', 'Kubernetes basics'],
    soft: ['Calm under pressure', 'Thinks about security', 'Writes clear runbooks'],
    experienceNote: 'At least 1 year in DevOps, cloud, or system administration, up to 3 years. Cloud certifications are a plus.',
  },
  {
    team: 'Product & Design', title: 'UI/UX Designer', experience: '0–2 years',
    summary: 'Design storefronts, apps, and dashboards that are easy to use and good to look at.',
    responsibilities: ['Design wireframes, flows, and high-fidelity screens', 'Build and maintain design systems in Figma', 'Run quick usability checks', 'Hand off clear specs to developers'],
    technical: ['Figma', 'Design systems', 'Prototyping', 'Responsive design', 'Accessibility basics'],
    soft: ['User empathy', 'Open to critique', 'Presents ideas clearly'],
    experienceNote: 'A portfolio matters more than years. Freshers to 2 years of product or e-commerce design.',
  },
  {
    team: 'Product & Design', title: 'Business Analyst', experience: '0–2 years',
    summary: 'Translate client goals into clear requirements the engineering team can build.',
    responsibilities: ['Run requirement calls with clients', 'Write user stories and acceptance criteria', 'Track scope, timelines, and changes', 'Test features against requirements'],
    technical: ['Jira or Linear', 'Notion or Confluence', 'Flowcharts', 'SQL basics', 'Excel'],
    soft: ['Listening', 'Structured writing', 'Stakeholder management'],
    experienceNote: 'Freshers with a technical degree are welcome. Up to 2 years in BA, product, or project roles helps.',
  },
  {
    team: 'QA & Testing', title: 'QA Automation Engineer', experience: '0–3 years',
    summary: 'Catch bugs before customers do, with automated and manual testing.',
    responsibilities: ['Write test cases for new features', 'Build automated UI and API tests', 'Run tests in CI and report results', 'Reproduce and document bugs clearly'],
    technical: ['Playwright or Cypress', 'JavaScript or Python', 'Postman', 'SQL basics', 'Git'],
    soft: ['Curiosity', 'Thoroughness', 'Clear bug reports'],
    experienceNote: '0–3 years in QA. Freshers with automation projects are welcome.',
  },
]

/* ── Careers ────────────────────────────────────────────────────────────── */

export const careerValues: [string, string][] = [
  ['Senior engineers to learn from', 'Every project is led by experienced engineers who own their craft—so you get real code review, real mentorship, and high standards from day one.'],
  ['Real ownership', 'You own problems end to end—from the first conversation to production—rather than picking up tickets someone else scoped.'],
  ['Direct communication', 'No layers of account managers or status theatre. You talk to the people doing the work and to the clients you build for.'],
  ['Meaningful work', 'We take on serious software and AI problems for ambitious teams, so the work you ship actually matters to a business.'],
  ['Remote-first, async-friendly', 'Work from where you do your best thinking. We optimize for focus and written clarity over meetings and presence.'],
  ['Growth without bureaucracy', 'A dedicated learning budget, exposure to modern AI and infra, and a flat structure where good ideas win regardless of title.'],
]

export type CareerOpening = {
  slug: string
  role: string
  team: string
  type: string
  location: string
  experience: string
  posted: string
  summary: string
  stack: string[]
  responsibilities: string[]
  requirements: string[]
  niceToHave: string[]
}


export const careerProcess = [
  ['01', 'Application', 'Apply for a role with your CV and a short note on why it fits you. Every application is read by an engineer, and you hear back from us either way.'],
  ['02', 'Intro Conversation', 'A relaxed call to understand your experience, what you are looking for, and whether the work and team are a genuine fit.'],
  ['03', 'Technical Deep-Dive', 'A practical, real-world technical conversation or exercise—no trick puzzles, just the kind of work you would actually do here.'],
  ['04', 'Team & Values Fit', 'A conversation about how you work, communicate, and collaborate, so both sides know the day-to-day will click.'],
  ['05', 'Offer & Onboarding', 'A clear offer and a structured onboarding that gets you into meaningful work quickly, with support from day one.'],
]

export const careerFaqs: [string, string][] = [
  ['Do you hire fully remote?', 'Yes. We are remote-first and async-friendly. Most of the team works fully remotely across time zones—we optimize for focus and written clarity rather than presence.'],
  ['Do you hire early-career engineers?', 'Our Software Engineer role is open to engineers with 2+ years of professional experience, working alongside and mentored by our senior team. We don’t currently run an internship or graduate program.'],
  ['What does your interview process look like?', 'A short intro conversation, a practical technical deep-dive based on real work (no trick puzzles), and a team-fit conversation—then an offer. The whole process is usually wrapped up in a couple of weeks.'],
  ['What is the tech stack I would work with?', 'It varies by project, but commonly TypeScript, React/Next.js, Node, Python, and Go, with AI work on OpenAI, Anthropic, and open models, and cloud on AWS, GCP, and Kubernetes. We pick the right tool for the problem.'],
  ['I don’t see a role that fits. Can I still apply?', 'Absolutely. We are always interested in talking to strong engineers, designers, and AI specialists. Send a general application and tell us what you want to work on—we will reach out if there is a fit.'],
]

export const recruitmentFaqs: [string, string][] = [
  ['How quickly can you present candidates?', 'For most roles we deliver a curated shortlist within days, and typically fill positions within 2–4 weeks depending on seniority and specialization.'],
  ['How do you vet candidates before presenting them?', 'Every candidate completes an engineering-led screen: a recruiter interview, technical skills assessment, and reference checks. Because our screening is run by engineers, you only meet people who can actually do the work.'],
  ['What is the difference between contract, contract-to-hire, and direct hire?', 'Contract staffing brings in specialists for a defined period while we act as the employer of record. Contract-to-hire lets you evaluate someone on real work before converting them to a full-time employee. Direct hire places a permanent employee on your team from day one.'],
  ['Do you offer a placement guarantee?', 'Yes. Direct-hire placements include a replacement guarantee period—if a hire does not work out within that window, we find a replacement at no additional fee.'],
  ['How do your fees work?', 'Direct hire is a success-based fee owed only when you make a hire. Contract and contract-to-hire are billed at a transparent hourly or monthly rate that includes payroll and compliance. We confirm terms before any work begins.'],
]

/* ── Hiring platform (HR-facing) ───────────────────────────────────────── */

// Every check below is something a candidate completes before appearing in a shortlist.
export const verificationChecks: [string, string][] = [
  ['Identity & work history', 'We confirm who the candidate is and verify their employment history against what their CV claims.'],
  ['Hands-on technical assessment', 'A practical, role-specific exercise reviewed by a senior engineer—not a keyword filter or a trivia quiz.'],
  ['Live engineering interview', 'A conversation with an engineer about real systems they have built, the trade-offs they made, and what they would change.'],
  ['Communication & collaboration', 'We assess how clearly they explain decisions and work with a team, because that decides whether a hire sticks.'],
  ['Reference checks', 'We speak to previous managers or colleagues and share the findings with you in the candidate report.'],
]

// What HR receives with each shortlisted candidate.
export const candidateReport: [string, string][] = [
  ['Verified skills', 'What was assessed, how, and where the candidate was strong or weaker.'],
  ['Engineer’s written assessment', 'A plain-language summary from the engineer who interviewed them—no jargon required to read it.'],
  ['Reference summary', 'Key points from reference conversations, so there are no surprises after the offer.'],
  ['Availability & expectations', 'Notice period, work arrangement, location, and compensation expectations stated up front.'],
]

// Illustrative only — rendered with an "Example" label so it is never mistaken for a real candidate.
export const sampleShortlist = [
  { role: 'Senior Backend Engineer', level: 'Senior · 8+ yrs', skills: ['Node.js', 'PostgreSQL', 'AWS', 'Event-driven systems'], checks: ['Identity', 'Technical', 'Interview', 'References'], note: 'Led a payments-service migration; strong on reliability and clear written communication.' },
  { role: 'Full-Stack Engineer', level: 'Mid–Senior · 5+ yrs', skills: ['TypeScript', 'React', 'Next.js', 'GraphQL'], checks: ['Identity', 'Technical', 'Interview', 'References'], note: 'Owns features end to end; sharp product sense and comfortable with ambiguity.' },
  { role: 'ML Engineer', level: 'Senior · 6+ yrs', skills: ['Python', 'LLM apps', 'MLOps', 'Evaluation'], checks: ['Identity', 'Technical', 'Interview', 'References'], note: 'Has shipped retrieval and evaluation pipelines to production, not just prototypes.' },
]
