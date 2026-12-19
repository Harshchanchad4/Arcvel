// The long-form story behind each project in lib/work.ts, keyed by its slug.
// Every engagement follows the same six-stage arcvel delivery cycle:
// 01 Discovery → 02 Scope Gathering → 03 Solutioning Team → 04 Dev Team → 05 DevOps Team → 06 Tech Partner.
// Client names stay private. Keep outcomes qualitative unless the client has
// approved a number (that goes in `metric` in lib/work.ts).

export const caseStudyStages = [
  { id: 'discovery', name: 'Discovery', team: 'Discovery Lead & Domain Engineer', cue: 'Where we can help' },
  { id: 'scope-gathering', name: 'Scope Gathering', team: 'Product Lead & Commercial', cue: 'Decide & agree scope' },
  { id: 'solutioning-team', name: 'Solutioning Team', team: 'Solution Architects', cue: 'Handover & blueprint' },
  { id: 'dev-team', name: 'Dev Team', team: 'Senior Engineering Squad', cue: 'Rapid implementation' },
  { id: 'devops-team', name: 'DevOps Team', team: 'DevOps & Infrastructure', cue: 'Live site & reliability' },
  { id: 'tech-partner', name: 'Tech Partner', team: 'Dedicated Maintenance Squad', cue: 'Sole tech partner' },
] as const

export type CaseStudyStageId = (typeof caseStudyStages)[number]['id']

export type CaseStudy = {
  seoTitle: string
  seoDescription: string
  engagementNote: string
  discovery: {
    team: string
    handoff: string
    headline: string
    summary: string
    painPoints: string[]
    opportunities: string[]
    constraints: string[]
  }
  scopeGathering: {
    team: string
    handoff: string
    headline: string
    summary: string
    options: { name: string; recommended?: boolean; why: string }[]
    agreedScope: string[]
    heldForLater: string[]
  }
  solutioningTeam: {
    team: string
    handoff: string
    headline: string
    summary: string
    decisions: [decision: string, rationale: string][]
    architecture: [layer: string, detail: string][]
  }
  devTeam: {
    team: string
    handoff: string
    headline: string
    summary: string
    velocityPractices: string[]
    delivered: [need: string, solution: string][]
  }
  devopsTeam: {
    team: string
    handoff: string
    headline: string
    summary: string
    infraOwnership: [area: string, detail: string][]
    launchSteps: string[]
    outcomeSummary: string
    changes: string[]
  }
  techPartner: {
    team: string
    handoff: string
    headline: string
    summary: string
    retainerScope: [area: string, detail: string][]
    continuousCare: string[]
  }
}

export const caseStudies: Record<string, CaseStudy> = {
  'headless-shopify-strapi-skincare': {
    seoTitle: 'Headless Shopify + Strapi Storefront for a Skincare Brand: Case Study',
    seoDescription: 'How arcvel took a skincare brand from discovery and scope gathering through solutioning, rapid Next.js + Strapi development, and DevOps handover for a live headless storefront.',
    engagementNote: 'End-to-end build · Discovery to live production',
    discovery: {
      team: 'Discovery Lead & Commerce Architect',
      handoff: 'Business Opportunity & Bottleneck Brief',
      headline: 'Finding where education and checkout were disconnected',
      summary: 'A fast-growing skincare brand converted shoppers through education—explaining active ingredients, skin concerns, and multi-step routines. During discovery, we audited their analytics, Shopify theme, and editorial workflow and saw that educational content lived in isolated blog posts that rarely led to a cart.',
      painPoints: [
        'Product pages could only hold flat descriptions, not linked ingredient profiles or routine steps',
        'Paid social landing pages loaded heavy theme scripts on mobile connections',
        'Routine bundles had to be assembled manually by merchandising on every campaign',
        'Search and filter tools couldn’t query by concern, skin type, and active ingredient together',
      ],
      opportunities: [
        'Turn ingredient and skin-concern education directly into shoppable landing experiences',
        'Raise average order value by surfacing curated AM/PM routine bundles inline',
        'Decouple content publishing from storefront code so marketing ships campaigns daily',
      ],
      constraints: [
        'Keep Shopify checkout, payment gateways, tax, and existing fulfilment apps intact',
        'Preserve existing organic URLs and search rankings during transition',
        'Editorial team works inside a structured CMS UI, never in code or Git',
      ],
    },
    scopeGathering: {
      team: 'Engagement Partner & Product Lead',
      handoff: 'Signed Scope, Milestone Plan & Handover Pack',
      headline: 'Negotiating a phased scope that kept checkout risk at zero',
      summary: 'Instead of pitching a risky full-platform replacement, we laid out three technical paths with timeline and upkeep trade-offs. After commercial negotiation, we locked a phased scope: launch the core catalogue and ingredient engine first, while keeping Shopify’s native checkout untouched.',
      options: [
        { name: 'Headless Next.js + Shopify + Strapi', recommended: true, why: 'Shopify handles commerce and checkout, Strapi models linked skincare content, and Next.js compiles both into sub-second pages.' },
        { name: 'Shopify Online Store 2.0 with metaobjects', why: 'Lower initial setup, but awkward relational queries across ingredients, concerns, routines, and multi-step bundles.' },
        { name: 'Full custom commerce backend', why: 'Unnecessary engineering overhead rebuilding cart, discounts, and PCI checkout Shopify already handles reliably.' },
      ],
      agreedScope: [
        'Relational Strapi content model for ingredients, concerns, skin types, routines, and modular landing pages',
        'Next.js App Router storefront connected to Shopify Storefront API for live inventory, cart, and checkout',
        'Concern + ingredient filtering across collection and search pages',
        'Automated webhook revalidation and full URL redirect parity before cutover',
      ],
      heldForLater: [
        'Custom loyalty points ledger (kept existing Shopify loyalty app in phase 1)',
        'Multi-region currency storefronts (deferred to phase 2 after core launch)',
      ],
    },
    solutioningTeam: {
      team: 'Solution Architects & Commerce Tech Lead',
      handoff: 'Content Schema, API Contracts & Rendering Blueprint',
      headline: 'Designing the content-to-commerce graph before writing UI',
      summary: 'Once scope was signed, we handed the brief to the solutioning team. Their priority was making sure Strapi and Shopify never drifted out of sync and that editors could link any ingredient or routine step to live SKUs without duplicating product prices or stock.',
      decisions: [
        ['Shopify owns SKU truth; Strapi owns story', 'Strapi stores only the Shopify product handle/ID as a reference; price, variant availability, and discounts always resolve from Shopify Storefront API.'],
        ['Static-first with targeted ISR webhooks', 'Product and ingredient pages pre-render at the edge and revalidate selectively via tag-based webhooks instead of rebuilding the entire site.'],
        ['Schema-driven structured data', 'Solutioning baked JSON-LD Product, FAQ, and Breadcrumb schemas into the page templates so search engines and AI answers index clean clinical metadata.'],
      ],
      architecture: [
        ['Storefront Layer', 'Next.js App Router with Server Components, edge caching, and tag-based on-demand revalidation'],
        ['Commerce Engine', 'Shopify Storefront GraphQL API for variants, cart mutations, discount codes, and native Shopify Checkout'],
        ['Content Graph', 'Strapi CMS with relational types (Ingredients, Concerns, Routines) and dynamic page-builder zones'],
        ['Sync & Webhooks', 'Signed Shopify & Strapi webhooks triggering granular cache invalidation per affected slug'],
      ],
    },
    devTeam: {
      team: 'Senior Frontend, Commerce & CMS Engineers',
      handoff: 'QA-Verified Storefront & Strapi Editorial Studio',
      headline: 'Parallel streams let the dev team build CMS and storefront together',
      summary: 'Working from the solutioning blueprint, our dev team split into two parallel tracks—one building the Strapi content schemas, editorial previews, and webhook handlers, and the other implementing the Next.js storefront, filtering, and routine bundle builder.',
      velocityPractices: [
        'Contract-first TypeScript types generated from GraphQL and Strapi schemas on day one so frontend never waited on CMS data',
        'Shared UI primitives for product cards, routine drawers, and skin-concern badges built as composable Server Components',
        'Draft-preview mode wired into Strapi so marketers reviewed unpublished routine pages on real staging URLs',
        'Automated end-to-end Playwright checks covering add-to-cart, bundle discounts, and checkout handoff',
      ],
      delivered: [
        ['Shoppable ingredient & routine pages', 'Dynamic Next.js routes pulling Strapi clinical copy alongside live Shopify add-to-cart cards'],
        ['Routine bundle builder', 'Interactive multi-step routine selector that adds matched SKUs to the Shopify cart in one click'],
        ['Multi-facet catalogue discovery', 'Instant filtering by skin concern, skin type, and active ingredient with shareable URL parameters'],
        ['No-code campaign builder', 'Modular Strapi sections with live preview so marketing ships drops without developer tickets'],
        ['SEO & AI search readiness', 'Automated canonical tags, 301 redirect map, and rich JSON-LD structured data per page'],
      ],
    },
    devopsTeam: {
      team: 'DevOps, Cloud & Release Engineers',
      handoff: 'Live Production Site, Alerts & Editorial Runbooks',
      headline: 'Zero-downtime DNS cutover, edge caching, and live site ownership',
      summary: 'Our DevOps and infrastructure team took the verified build through staging parity, load testing, and DNS cutover—ensuring traffic spikes from paid campaigns hit cached edge responses while Strapi and webhook workers stayed resilient.',
      infraOwnership: [
        ['Edge & Storefront Hosting', 'Zero-downtime preview and production deployments with instant rollback and regional edge caching'],
        ['Managed Strapi & Media', 'Containerised Strapi instance backed by managed PostgreSQL, automated daily snapshots, and CDN image optimisation'],
        ['Webhook Resilience', 'Idempotent revalidation endpoints with retry handling and failure alerts if a Strapi or Shopify webhook drops'],
        ['Observability & Uptime', 'Synthetic checkout-handoff checks, Core Web Vitals tracking, and error alerting routed to engineering Slack'],
      ],
      launchSteps: [
        'Migrated legacy blog guides into structured Strapi entries and verified every 301 redirect against crawl logs',
        'Load-tested collection pages and cart mutations ahead of a scheduled campaign drop',
        'Switched DNS to the headless storefront in front of the live Shopify checkout with zero order interruption',
        'Ran hands-on Strapi training for the content team and handed over architecture and incident runbooks',
      ],
      outcomeSummary: 'Education and purchasing now live on the same fast page. Marketing publishes routine campaigns independently, and the infrastructure stays fast under social traffic spikes.',
      changes: [
        'Ingredient and routine guides convert directly into cart additions without extra clicks',
        'Bundles and cross-sells are embedded cleanly into browsing and product discovery',
        'Content and campaign launches run in Strapi with zero developer bottleneck',
      ],
    },
    techPartner: {
      team: 'Dedicated Commerce & Maintenance Squad',
      handoff: 'Ongoing Roadmap, Seasonal Drops & Sole Tech Ownership',
      headline: 'Staying on as sole tech partner for campaigns, upgrades, and growth',
      summary: 'After launch, we did not walk away. We remained the brand’s sole technology partner—maintaining Next.js, Strapi, and Shopify integrations, shipping phase-2 features like regional markets, and keeping Core Web Vitals sharp ahead of every product drop.',
      retainerScope: [
        ['Proactive Platform Care', 'Dependency, Next.js, Strapi, and Shopify API version upgrades tested on staging before production'],
        ['Campaign & Drop Readiness', 'Pre-sale load checks, landing-page component extensions, and live standby during major launches'],
        ['CRO & Merchandising Iteration', 'Ongoing A/B tests on routine bundles, cart cross-sells, and mobile PDP speed'],
        ['Single Point of Ownership', 'One team holding storefront, CMS, webhooks, and hosting—no finger-pointing across agencies'],
      ],
      continuousCare: [
        'Monthly roadmap sprints turning marketing feedback into new Strapi blocks and commerce flows',
        'Continuous Core Web Vitals and webhook error monitoring with same-day resolution',
        'Phase-2 international currency and loyalty enhancements delivered by the original builders',
      ],
    },
  },

  'ai-operations-platform': {
    seoTitle: 'AI Operations Platform with Human-in-the-Loop Review: Case Study',
    seoDescription: 'How arcvel moved an operations team from manual email and PDF triage through discovery, scope gathering, solutioning, Python agent engineering, and DevOps deployment.',
    engagementNote: 'Production AI agents · Audit to monitored runtime',
    discovery: {
      team: 'Discovery Lead & AI Systems Engineer',
      handoff: 'Workflow Time-Motion & Risk Map',
      headline: 'Pinpointing where manual triage slowed ops without risking bad actions',
      summary: 'An operations team spent hours every morning reading inbound emails, downloading attached PDFs and invoices, re-typing values into their CRM and back-office tools, and chasing missing fields. In discovery, we shadowed the team and classified every task by volume, structure, and risk.',
      painPoints: [
        'High-volume inbound emails mixed urgent escalations with routine status updates and document submissions',
        'Staff manually copied fields from scanned PDFs and varied vendor formats into two separate internal tools',
        'No consistent audit trail existed when edge cases were escalated across shifts',
        'Previous rule-based scripts broke whenever a sender changed email phrasing or PDF layout',
      ],
      opportunities: [
        'Automate intent classification, urgency routing, and structured PDF extraction end to end',
        'Let agents execute safe, reversible CRM lookups and draft updates through scoped APIs',
        'Route low-confidence or financial-impact actions to a one-click human approval queue',
      ],
      constraints: [
        'Existing CRM and back-office systems could not be replaced',
        'PII and customer records had to remain strictly inside approved cloud regions with no model training retention',
        'Every automated action needed an explainable log and predictable per-task inference cost',
      ],
    },
    scopeGathering: {
      team: 'Engagement Partner & AI Product Lead',
      handoff: 'Evaluated Scope & Confidence-Gate Agreement',
      headline: 'Scoping around measurable accuracy before full autonomy',
      summary: 'Rather than promising a magical do-everything assistant, we negotiated a clear scope anchored on two high-volume workflows—email triage and document intake—with a written accuracy threshold required before any agent moved from shadow mode to automatic execution.',
      options: [
        { name: 'Scoped tool-using agents + human review', recommended: true, why: 'Automates repetitive triage and data entry while keeping human approval on high-risk or low-confidence cases.' },
        { name: 'Internal Q&A chatbot', why: 'Helps staff look up policies, but leaves every email read and PDF data-entry step manual.' },
        { name: 'Regex & template OCR rules', why: 'Brittle across real-world vendor formats and incapable of understanding intent or urgency.' },
      ],
      agreedScope: [
        'Email intent/urgency triage with suggested replies grounded in internal SOPs',
        'PDF and scanned form extraction validated against strict Pydantic schemas and business rules',
        'Scoped CRM and back-office tool connectors with role-restricted permissions',
        'Human-in-the-loop review queue plus a golden evaluation dataset built from anonymised historical cases',
      ],
      heldForLater: [
        'Outbound autonomous customer negotiation emails (kept human-approved in phase 1)',
        'Multi-language voice call intake (scheduled for phase 2)',
      ],
    },
    solutioningTeam: {
      team: 'AI Solution Architect & Backend Lead',
      handoff: 'Agent State Machine, Eval Spec & Guardrail Blueprint',
      headline: 'Designing bounded agents, PII redaction, and deterministic gates',
      summary: 'After scope sign-off, our solutioning team designed the agent pipeline as an explicit state machine rather than an open-ended prompt loop. Every step—redaction, retrieval, extraction, confidence scoring, and tool execution—had strict input/output contracts.',
      decisions: [
        ['Structured extraction before tool calls', 'Agents output typed JSON validated against business rules before any CRM write is attempted, eliminating malformed records.'],
        ['Confidence + risk routing matrix', 'Read-only enrichment runs automatically; state-changing writes require both high extraction confidence and an explicit policy pass, else route to human review.'],
        ['Pre-model PII scrubbing & regional routing', 'Sensitive identifiers are tokenised before LLM calls and restored locally when writing back to internal APIs inside approved regions.'],
      ],
      architecture: [
        ['Agent Runtime', 'Python FastAPI workers orchestrating bounded LLM tool-calling pipelines and retries'],
        ['Grounded Retrieval', 'RAG index over operational SOPs, policy handbooks, and past resolved edge cases'],
        ['Guardrails & Evals', 'Schema validation, PII redaction middleware, and automated regression evals on anonymised tickets'],
        ['Human Review Queue', 'Lightweight review UI showing source email/PDF, extracted fields, confidence score, and one-click approve/edit'],
      ],
    },
    devTeam: {
      team: 'AI Engineers, Backend & Frontend Squad',
      handoff: 'Eval-Passing Agent Services & Review Console',
      headline: 'Rapidly shipping agents alongside an evaluation harness from week one',
      summary: 'Our dev team built the evaluation suite first using anonymised historical emails and invoices, then iterated prompts, retrieval chunking, and tool connectors against live accuracy benchmarks while building the ops review console in parallel.',
      velocityPractices: [
        'Golden eval suite wired into CI so every prompt or schema tweak measured precision, recall, and latency automatically',
        'Idempotent tool wrappers around legacy CRM and ERP APIs to prevent duplicate ticket creation on retries',
        'Shadow-mode logging built early so real inbound traffic tested accuracy safely before touching live records',
        'Modular parser adapters supporting native PDFs, scans, and email attachments uniformly',
      ],
      delivered: [
        ['Intent & urgency triage', 'Classifies inbound threads, pulls relevant SOP context, and routes queues with drafted responses'],
        ['Validated document entry', 'Extracts line items and metadata from PDFs, checks totals and IDs, and flags discrepancies'],
        ['Scoped CRM tool execution', 'Creates/updates records via least-privilege service tokens with automatic rollback on API failure'],
        ['One-click human review', 'Side-by-side source viewer and pre-filled form for low-confidence or high-value actions'],
        ['Searchable audit ledger', 'Logs every prompt version, retrieved document, tool call, confidence score, and reviewer decision'],
      ],
    },
    devopsTeam: {
      team: 'DevOps, MLOps & Cloud Security Team',
      handoff: 'Regional Production Cluster & Cost/Accuracy Telemetry',
      headline: 'Deploying private regional workers with cost caps and shadow-to-live rollout',
      summary: 'Our DevOps and infra team provisioned the isolated regional runtime, secrets management, and observability stack—running the system in shadow mode first, then gradually enabling automated execution as accuracy and latency held in production.',
      infraOwnership: [
        ['Regional Cloud Isolation', 'Containerised Python workers deployed in agreed cloud regions with private VPC egress to internal APIs'],
        ['Queue & Backpressure Control', 'Async task queues smoothing morning email spikes and isolating rate-limited downstream CRM endpoints'],
        ['Model Cost & Latency Guardrails', 'Token-budget alerts, fallback model routing, and per-workflow cost telemetry dashboards'],
        ['Compliance & Audit Retention', 'Encrypted audit logs, automated secrets rotation, and zero third-party model training retention'],
      ],
      launchSteps: [
        'Deployed in shadow mode for two weeks: agents generated triage and extractions silently while ops verified parity',
        'Promoted low-risk triage categories to automatic execution once golden and live accuracy matched sign-off targets',
        'Trained operations leads on the review queue, exception overrides, and confidence threshold tuning',
        'Handed over runbooks for model-version upgrades, API key rotation, and queue replay',
      ],
      outcomeSummary: 'Routine triage and document entry run continuously on their own, while the operations team focuses on nuanced exceptions backed by a complete, searchable audit trail.',
      changes: [
        'Operations team reclaims hours every week from repetitive inbox reading and manual data entry',
        'Inbound requests receive faster, consistent first responses grounded in approved policies',
        'Every automated decision and human override is logged and auditable end to end',
      ],
    },
    techPartner: {
      team: 'AI Maintenance & Automation Squad',
      handoff: 'Continuous Eval Tuning, New Workflows & Sole Tech Support',
      headline: 'Acting as sole tech partner to keep agents accurate and expand automation',
      summary: 'Production AI systems drift if left unattended. We stayed on in an ongoing maintenance and engineering partnership—monitoring extraction accuracy as vendor PDFs change, updating models safely, and automating the next operations workflows one by one.',
      retainerScope: [
        ['Eval & Drift Maintenance', 'Weekly review of human-override cases added straight back into the golden evaluation suite'],
        ['Model & Prompt Lifecycle', 'Benchmarked upgrades to newer models with latency and per-task cost verified before rollout'],
        ['Connector & Schema Care', 'Immediate updates when downstream CRM APIs, email formats, or vendor templates change'],
        ['Workflow Expansion', 'Iterative delivery of phase-2 automations without onboarding a new vendor'],
      ],
      continuousCare: [
        'Proactive monitoring of extraction confidence, API retries, and monthly token budgets',
        'Fast turnaround on new document types and SOP policy updates in the RAG knowledge base',
        'Direct Slack access to the engineers who designed and built the agent runtime',
      ],
    },
  },

  'scalable-saas-platform': {
    seoTitle: 'Multi-Tenant SaaS Re-Architecture with SSO and Billing: Case Study',
    seoDescription: 'How arcvel transformed an early-stage B2B SaaS codebase through discovery, scope gathering, solutioning, incremental dev sprints, and DevOps CI/CD rollout.',
    engagementNote: 'Live SaaS evolution · Zero-downtime multi-tenancy',
    discovery: {
      team: 'Discovery Lead & Principal Systems Engineer',
      handoff: 'Codebase Risk Audit & Enterprise Readiness Report',
      headline: 'Diagnosing why every new enterprise customer required engineering work',
      summary: 'A B2B SaaS team had strong product-market fit, but their MVP codebase assumed single-team setups, manual account provisioning, and flat billing. During discovery, we traced every onboarding ticket and database query to find what actually blocked enterprise deals.',
      painPoints: [
        'New customer workspaces required manual database seeding and config edits by engineers',
        'Enterprise prospects asked for SAML/OIDC SSO, granular RBAC, and audit logs the app didn’t support',
        'Customer data isolation relied on application-level filters that were easy to miss in new endpoints',
        'Monolithic deployments had no preview environments or automated rollback safety',
      ],
      opportunities: [
        'Enforce tenant isolation directly in PostgreSQL so security doesn’t depend on every developer remembering a WHERE clause',
        'Replace engineering-led onboarding with self-serve workspace setup, invites, and Stripe usage metering',
        'Unlock enterprise procurement with SSO, role-based permissions, and SOC 2-ready audit logs',
      ],
      constraints: [
        'Cannot freeze product feature shipping for a 6-month ground-up rewrite',
        'Existing paying customers must migrate onto the new tenancy model with zero downtime',
        'A lean internal engineering team must comfortably own and extend the architecture afterwards',
      ],
    },
    scopeGathering: {
      team: 'Engagement Partner & Technical Lead',
      handoff: 'Strangler-Pattern Roadmap & Milestone Agreement',
      headline: 'Agreeing on incremental re-architecture instead of a risky rewrite',
      summary: 'We compared a full rewrite against patching features onto the fragile core and recommended an incremental re-architecture behind feature flags. After commercial alignment, we sequenced the scope into shippable slices that unblocked enterprise sales early.',
      options: [
        { name: 'Incremental re-architecture behind flags', recommended: true, why: 'Rebuilds tenancy, auth, and billing underneath live traffic while product features keep shipping.' },
        { name: 'Greenfield rewrite', why: 'Months of stalled roadmap followed by a high-risk big-bang customer data migration.' },
        { name: 'Ad-hoc enterprise patches', why: 'Gets one deal done quickly but multiplies technical debt for every subsequent customer.' },
      ],
      agreedScope: [
        'PostgreSQL Row-Level Security (RLS) with request-scoped tenant context middleware',
        'Enterprise SSO (SAML 2.0 and OIDC) plus workspace roles and permissions',
        'Stripe seat + usage-based metering and self-serve onboarding flows',
        'Internal support & customer-success admin console plus immutable audit logging',
      ],
      heldForLater: [
        'Custom white-label domain routing per tenant (kept on standard subdomains in phase 1)',
        'Dedicated single-tenant regional database clusters (planned as an enterprise tier add-on)',
      ],
    },
    solutioningTeam: {
      team: 'Solution Architects & Security Lead',
      handoff: 'Tenancy Spec, Auth Boundary & Migration Blueprint',
      headline: 'Enforcing tenant boundaries at the database and request-pipeline layers',
      summary: 'Once the roadmap was agreed, our solutioning team specified how tenant identity flows from the edge through API middleware into PostgreSQL transactions—making cross-tenant leakage structurally impossible even as new features ship quickly.',
      decisions: [
        ['Database-enforced Row-Level Security', 'Every API request sets a transaction-local tenant ID via middleware; PostgreSQL RLS policies enforce isolation at the storage engine level.'],
        ['Dual-write & backfill migration path', 'Existing single-tenant tables migrate in reversible schema steps with automated parity checks before flipping tenant flags.'],
        ['Unified Auth & RBAC claims', 'Passwordless, email, SAML, and OIDC sessions resolve into one internal workspace-membership model with explicit permission checks.'],
      ],
      architecture: [
        ['Frontend', 'React & TypeScript workspace app with role-aware navigation and self-serve onboarding'],
        ['API & Auth', 'Node.js services with strict tenant context middleware, SAML/OIDC SSO, and RBAC guards'],
        ['Data Layer', 'PostgreSQL with Row-Level Security, indexed tenant keys, and append-only audit event tables'],
        ['Billing Engine', 'Idempotent usage metering pipeline synced to Stripe subscriptions, seats, and webhook reconciliation'],
      ],
    },
    devTeam: {
      team: 'Senior Full-Stack & Platform Engineers',
      handoff: 'Feature-Flagged Releases & Automated Test Suite',
      headline: 'Shipping tenancy, SSO, and billing in weekly production slices',
      summary: 'Our dev team worked directly inside the client’s GitHub and issue tracker alongside their engineers. Every capability shipped behind feature flags with integration tests verifying tenant isolation on every pull request.',
      velocityPractices: [
        'Automated cross-tenant isolation tests running in CI against real PostgreSQL RLS policies on every commit',
        'Feature flags controlling gradual rollout per workspace so risky changes were tested on internal orgs first',
        'Typed API contracts and shared RBAC decorators eliminating boilerplate across endpoints',
        'Weekly live demos and pair-programming sessions so the internal team never lost context',
      ],
      delivered: [
        ['Hard tenant isolation', 'PostgreSQL RLS policies and connection-pool context wrapper verified across all core tables'],
        ['Enterprise SSO & RBAC', 'Self-serve SAML/OIDC configuration, domain verification, and granular workspace roles'],
        ['Usage & seat billing', 'Stripe checkout, automated seat sync, usage event aggregation, and webhook retry handling'],
        ['Self-serve onboarding', 'Automated workspace provisioning, team invites, and guided setup with zero engineer intervention'],
        ['Support admin console', 'Internal tooling to inspect account health, adjust plans, and audit usage safely'],
      ],
    },
    devopsTeam: {
      team: 'DevOps, CI/CD & Reliability Team',
      handoff: 'Ephemeral Preview Environments, CI/CD & Production Runbooks',
      headline: 'Building safe release pipelines, batch migrations, and audit observability',
      summary: 'Our DevOps team overhauled the delivery pipeline so both arcvel and the client’s in-house engineers could ship daily with confidence—adding ephemeral PR preview environments, safe database migration gates, and production telemetry.',
      infraOwnership: [
        ['CI/CD & Preview Environments', 'Automated test gates, lint/type checks, and isolated per-PR preview stacks with seeded test tenants'],
        ['Zero-Downtime Migrations', 'Expand-and-contract schema migrations with pre-deploy safety checks and automated rollback hooks'],
        ['Secrets & Compliance Posture', 'Centralised secrets management, least-privilege IAM roles, and tamper-evident audit log archival'],
        ['Monitoring & Alerting', 'Latency percentiles, error budgets, Stripe webhook lag alerts, and database pool saturation tracking'],
      ],
      launchSteps: [
        'Migrated existing customer workspaces in controlled batches with parity verification and instant flag rollback',
        'Documented Architecture Decision Records (ADRs) for tenancy, auth, and billing flows',
        'Ran pairing and release-drill sessions with the client’s in-house engineers until they owned deployments',
        'Handed over incident runbooks and SOC 2 evidence trails for access and change management',
      ],
      outcomeSummary: 'New customers onboard themselves in minutes, enterprise security reviews pass smoothly, and the internal engineering team ships on a clean foundation.',
      changes: [
        'Customer onboarding runs self-serve without pulling engineers off product work',
        'Enterprise SSO, RBAC, and audit logs turn security questionnaires from blockers into strengths',
        'CI/CD and preview environments make every future release safer and faster',
      ],
    },
    techPartner: {
      team: 'Principal Platform & Maintenance Partner',
      handoff: 'Ongoing Security Patching, Feature Velocity & Technical Stewardship',
      headline: 'Remaining the sole technical partner for maintenance, compliance, and scale',
      summary: 'As enterprise accounts scaled, we stayed embedded as their sole tech partner—handling infrastructure and dependency maintenance, supporting SOC 2 evidence cycles, tuning PostgreSQL performance, and co-delivering new product modules alongside their team.',
      retainerScope: [
        ['Security & Dependency Care', 'Routine CVE patching, Node.js/React upgrades, and secrets/access reviews'],
        ['Database & Query Tuning', 'Index optimisation, connection-pool scaling, and RLS policy audits as tenant volume grows'],
        ['Billing & Enterprise Support', 'Support for custom enterprise SAML configurations and Stripe plan evolution'],
        ['Roadmap Co-Delivery', 'Dedicated senior capacity ready to build phase-2 features without hiring delays'],
      ],
      continuousCare: [
        'Proactive production monitoring, incident response, and quarterly architecture reviews',
        'Zero knowledge loss: the same engineers who built tenancy and CI/CD maintain them',
        'Predictable ongoing capacity so leadership can commit to enterprise timelines confidently',
      ],
    },
  },

  'shopify-store-clothing-brand': {
    seoTitle: 'Shopify Store Redesign for a Clothing Brand: Case Study',
    seoDescription: 'How arcvel rebuilt a clothing brand’s Shopify store through discovery, scope gathering, solutioning, rapid Liquid development, and DevOps launch monitoring.',
    engagementNote: 'Online Store 2.0 rebuild · Peak-season safe cutover',
    discovery: {
      team: 'Discovery Lead & Shopify Specialist',
      handoff: 'Speed, App-Bloat & Sizing Friction Audit',
      headline: 'Finding why mobile social traffic bounced and returns stayed high',
      summary: 'A growing apparel brand had outgrown its off-the-shelf theme. Most traffic arrived from mobile Instagram and Meta ads, pages stalled on bloated third-party scripts, and shoppers routinely ordered two sizes and returned one.',
      painPoints: [
        'Heavy legacy theme and overlapping apps degraded mobile Core Web Vitals on paid ad clicks',
        'Unclear fit notes forced shoppers to guess sizes, driving avoidable return shipping costs',
        'Colour swatches triggered full page reloads or failed to reflect variant stock cleanly',
        'Merchandising needed developer help to launch new campaign lookbooks and collection layouts',
      ],
      opportunities: [
        'Replace heavy apps with native Online Store 2.0 sections to cut script weight and monthly SaaS spend',
        'Embed category-specific fit guides and model measurements right beside size selectors',
        'Give merchandising modular campaign blocks for faster social-drop launches',
      ],
      constraints: [
        'Stay on Shopify so the team keeps the admin and fulfilment workflows they know',
        'Zero downtime during an active seasonal sales calendar',
        'Keep every existing product and collection URL intact for SEO',
      ],
    },
    scopeGathering: {
      team: 'Engagement Partner & Commerce Lead',
      handoff: 'Signed Theme Scope & App-Consolidation Plan',
      headline: 'Choosing a lean Online Store 2.0 rebuild over headless overhead',
      summary: 'After auditing their catalogue and team size, we recommended a custom Online Store 2.0 theme instead of an expensive headless stack—keeping admin simplicity while capturing the speed gains they needed.',
      options: [
        { name: 'Custom Shopify theme (Online Store 2.0)', recommended: true, why: 'Delivers fast mobile performance and modular sections while keeping Shopify admin workflows intact.' },
        { name: 'Headless storefront', why: 'Adds hosting and maintenance complexity that this catalogue did not require yet.' },
        { name: 'Patch the existing theme', why: 'Structural CSS and script bloat inside the old theme capped any meaningful speed improvement.' },
      ],
      agreedScope: [
        'Custom Liquid sections and blocks for home, collections, PDPs, lookbooks, and ad landing pages',
        'Category-level size guides and instant in-place colour swatch switching',
        'Removal of redundant apps with native metafield-driven features',
        'Deferred UGC/reviews loading and clean GA4/Meta conversion tracking',
      ],
      heldForLater: [
        'Custom international multi-store setup (kept on single Shopify Markets config for phase 1)',
      ],
    },
    solutioningTeam: {
      team: 'Commerce Solution Architect & UX Lead',
      handoff: 'Section Schema Map & Performance Budget',
      headline: 'Architecting a zero-bloat section system and strict mobile speed budget',
      summary: 'Our solutioning team defined the metafield schema for size charts, fit notes, and swatch grouping alongside a strict JavaScript budget so pages stayed snappy on mid-range mobile devices.',
      decisions: [
        ['Zero-framework vanilla JS islands', 'Interactive cart drawer, swatches, and size modals use lightweight native web components instead of shipping heavy client bundles.'],
        ['Metafield-driven fit architecture', 'Size charts and model measurements attach by product category metafield, so merchandisers update sizing once per category.'],
        ['Below-the-fold script deferral', 'Reviews, UGC galleries, and analytics pixels load asynchronously after primary product imagery and add-to-cart are interactive.'],
      ],
      architecture: [
        ['Platform', 'Shopify Online Store 2.0 with category metafields and metaobjects'],
        ['Theme Code', 'Modular Liquid templates, CSS variables, and lightweight vanilla JavaScript'],
        ['Media Pipeline', 'Responsive Shopify CDN srcsets with explicit aspect ratios to eliminate layout shift'],
        ['Tracking', 'Clean GA4 and Meta Pixel / CAPI event mapping for view, add-to-cart, and checkout'],
      ],
    },
    devTeam: {
      team: 'Senior Shopify & Frontend Engineers',
      handoff: 'Tested Theme Package & Editorial Section Library',
      headline: 'Building section by section and testing on real mid-range phones',
      summary: 'Working in a dedicated Shopify development theme, our dev team built the core PDP, collection, and cart-drawer experience first, benchmarking speed and tap usability on real phones before layering campaign blocks.',
      velocityPractices: [
        'Shopify CLI preview branches reviewed asynchronously by merchandising on every milestone',
        'Automated Lighthouse CI checks guarding Core Web Vitals before any PR merged',
        'Reusable section presets so campaign pages share consistent spacing and typography',
      ],
      delivered: [
        ['Fast mobile PDPs', 'Lean Liquid markup, preloaded hero imagery, and pruned third-party app scripts'],
        ['Clearer sizing & fit', 'Slide-out size guide per category with garment measurements and model fit notes'],
        ['Instant variant swatches', 'In-place gallery and stock switching across colours with zero page reload'],
        ['Self-serve merchandising', 'Reusable hero, lookbook, and editorial blocks configurable in Shopify Customizer'],
        ['Deferred reviews & UGC', 'Lazy-loaded social proof sections that never block initial add-to-cart'],
      ],
    },
    devopsTeam: {
      team: 'Release & Commerce Ops Team',
      handoff: 'Published Theme, Redirect Verification & Post-Launch Watch',
      headline: 'Off-peak theme publish, URL checks, and two-week live monitoring',
      summary: 'Our release and ops team handled staging QA across devices, verified URL and tracking parity, published the theme outside peak trading hours, and monitored real-user performance and checkout events for two weeks.',
      infraOwnership: [
        ['Theme Version Control', 'Git-backed Shopify theme repository with staging preview and instant theme-rollback readiness'],
        ['SEO & Redirect Guard', 'Pre-launch crawl verifying every collection, product, and campaign URL resolved cleanly'],
        ['Telemetry & Pixels', 'Live verification of GA4, Meta events, and Shopify checkout funnel parity post-publish'],
        ['Training & Handover', 'Recorded walkthroughs for every section and block so merchandising edits confidently'],
      ],
      launchSteps: [
        'Cross-browser and mobile device QA across iOS Safari, Android Chrome, and desktop',
        'Checked all existing URLs and analytics pixels on the staging theme',
        'Published the new theme during an off-peak window with instant rollback theme ready',
        'Monitored real-user Core Web Vitals, cart errors, and checkout completion for two weeks',
      ],
      outcomeSummary: 'Pages feel fast on mobile, shoppers have clear sizing guidance before buying, and the brand team launches campaigns without waiting on developers.',
      changes: [
        'Merchandising launches collections and campaign pages independently in Shopify',
        'Shoppers see clear fit notes and measurements before choosing a size',
        'A leaner store with fewer paid apps to maintain and debug',
      ],
    },
    techPartner: {
      team: 'Shopify Maintenance & Growth Partner',
      handoff: 'Seasonal Theme Care, Speed Audits & Sole Tech Ownership',
      headline: 'Ongoing Shopify maintenance and seasonal releases as sole tech partner',
      summary: 'Post-launch, we became the brand’s sole technical partner for Shopify—keeping the theme fast as new collections and apps arrive, building custom seasonal sections, and handling every technical update under one roof.',
      retainerScope: [
        ['Theme & Speed Hygiene', 'Monthly Lighthouse and Core Web Vitals checks so marketing pixels never slow mobile PDPs'],
        ['Seasonal Campaign Builds', 'New Online Store 2.0 sections, bundle promos, and lookbook templates shipped on demand'],
        ['App & Checkout Care', 'Ongoing maintenance for Shopify Functions, tracking integrations, and size-guide updates'],
        ['Peak-Season Standby', 'Pre-sale checklists and fast response during major festive and seasonal drops'],
      ],
      continuousCare: [
        'Single partner for storefront fixes, new merchandising requests, and analytics QA',
        'Clean Git-managed theme releases with zero accidental live theme regressions',
        'Continuous conversion refinements driven by real shopper behaviour',
      ],
    },
  },

  'retail-operations-integration': {
    seoTitle: 'ERP, POS & Shopify Inventory Integration for Omnichannel Retail: Case Study',
    seoDescription: 'How arcvel connected an omnichannel retailer’s online store, ERP, and POS through discovery, scope gathering, solutioning, Node.js worker engineering, and AWS DevOps.',
    engagementNote: 'Omnichannel integration · Parallel-run cutover',
    discovery: {
      team: 'Discovery Lead & Integration Architect',
      handoff: 'System-of-Record & Sync Bottleneck Map',
      headline: 'Mapping where store, ERP, and POS disagreed on stock and orders',
      summary: 'An omnichannel retailer sold online and across physical shops, but their storefront, ERP, and POS each held a different version of inventory. Staff spent hours exporting CSVs to reconcile stock after oversells.',
      painPoints: [
        'Online orders frequently sold items that had already been bought at a physical store counter',
        'Manual spreadsheet reconciliation introduced human error and delayed accounting closes',
        'API failures happened silently with no alerts until a customer complained',
      ],
      opportunities: [
        'Establish one explicit source of truth per data domain (stock, pricing, orders, fulfilment)',
        'Sync stock in near real time using webhooks where supported and smart polling for batch systems',
        'Surface failed syncs immediately with automated retries and daily reconciliation summaries',
      ],
      constraints: [
        'The existing ERP and store POS systems had to stay in place',
        'Legacy endpoints had strict rate limits and some only offered scheduled batch exports',
        'Live retail trading could not pause during integration rollout',
      ],
    },
    scopeGathering: {
      team: 'Engagement Partner & Systems Lead',
      handoff: 'Signed Ownership Matrix & Integration Scope',
      headline: 'Agreeing on record ownership before connecting any APIs',
      summary: 'We mapped every entity moving between Shopify, the ERP, and POS, then showed why generic connector apps broke on their ERP’s custom rules. After negotiation, we scoped a dedicated integration service with full auditability.',
      options: [
        { name: 'Custom integration service with ownership rules', recommended: true, why: 'Respects ERP/POS quirks, handles rate limits cleanly, and logs every sync event.' },
        { name: 'Off-the-shelf connector app', why: 'Quick install, but lacked support for custom ERP inventory rules and clear failure diagnostics.' },
        { name: 'Nightly batch CSV sync', why: 'Simple to script, but left online stock wrong for most of the trading day.' },
      ],
      agreedScope: [
        'Data-ownership matrix enforced across Shopify, ERP, and POS',
        'Near real-time inventory sync plus buy-online, pick-up-in-store (BOPIS) stock reservation',
        'Online orders pushed to ERP with fulfilment statuses flowing back to customers',
        'Dead-letter queue alerts and daily reconciliation reports',
      ],
      heldForLater: [
        'Automated supplier purchase-order generation (kept in ERP for phase 1)',
      ],
    },
    solutioningTeam: {
      team: 'Integration Architects & Data Lead',
      handoff: 'Queue Topology, Idempotency & Reconciliation Spec',
      headline: 'Designing an event-driven queue that never loses or doubles an update',
      summary: 'Our solutioning team designed a queued middleware layer backed by PostgreSQL so every stock delta and order event is idempotent, rate-limit safe, and traceable.',
      decisions: [
        ['Strict ownership per record type', 'ERP owns master SKU and warehouse counts; POS owns store counter deltas; Shopify owns online order creation—preventing circular overwrites.'],
        ['Idempotency keys on every job', 'Duplicate webhooks or retried batch files safely deduplicate in PostgreSQL before updating downstream stock.'],
        ['Hybrid event + scheduled catch-up', 'Webhook consumers handle instant changes while scheduled reconciliation sweeps catch missed updates from batch-only endpoints.'],
      ],
      architecture: [
        ['Worker Layer', 'Node.js queue workers enforcing rate limits, backoff retries, and idempotency'],
        ['State & Audit DB', 'PostgreSQL storing SKU mappings, sync checkpoints, and full payload audit logs'],
        ['Cloud Runtime', 'AWS workers and scheduled jobs for batch ERP exports'],
        ['Adapters', 'Dedicated Shopify, ERP, and POS API/export connectors'],
      ],
    },
    devTeam: {
      team: 'Backend & Integration Engineers',
      handoff: 'Integration Workers, Alerts & Reconciliation Dashboard',
      headline: 'Building resilient connectors and testing edge cases before cutover',
      summary: 'Our dev team built each connector against recorded ERP/POS payloads, simulating rate-limit throttling, partial order refunds, and network drops to verify zero stock drift.',
      velocityPractices: [
        'Replayable fixture suites simulating real POS bursts and ERP batch edge cases',
        'Structured correlation IDs linking every Shopify order to its ERP entry and audit log',
        'Daily automated diff jobs comparing store, ERP, and POS counts',
      ],
      delivered: [
        ['Unified inventory sync', 'Event-driven stock updates with scheduled catch-up for batch-only endpoints'],
        ['Order-to-ERP pipeline', 'Automated order ingestion into ERP with tracking numbers synced back to Shopify'],
        ['Store pickup stock accuracy', 'Location-level inventory exposed online and reserved immediately at checkout'],
        ['Dead-letter & alerting', 'Exponential backoff retries with Slack/email alerts when manual intervention is needed'],
        ['Daily reconciliation', 'Automated variance reports highlighting exact SKUs and timestamps'],
      ],
    },
    devopsTeam: {
      team: 'AWS DevOps & Operations Support',
      handoff: 'Parallel-Verified Live Sync & Alert Runbooks',
      headline: 'Running parallel reconciliation first, then switching over cleanly',
      summary: 'Our DevOps team deployed the AWS infrastructure and ran the sync in read-only shadow mode alongside manual spreadsheets until numbers matched 100%, then enabled live writes.',
      infraOwnership: [
        ['Managed AWS Workers', 'Auto-restarting Node.js workers with private networking and encrypted secrets'],
        ['Dead-Letter Recovery', 'One-click replay tooling for failed events after upstream ERP maintenance windows'],
        ['Proactive Alerting', 'Queue-depth, webhook-lag, and reconciliation-mismatch alerts routed to ops'],
      ],
      launchSteps: [
        'Ran parallel reconciliation against manual spreadsheets until reports matched consistently',
        'Enabled live stock and order writes one location/channel at a time',
        'Trained operations staff on the exception dashboard and alert runbooks',
      ],
      outcomeSummary: 'Online store, ERP, and physical POS now agree on inventory and orders, letting the operations team focus on exceptions rather than spreadsheets.',
      changes: [
        'Overselling caused by stale stock counts across channels has stopped',
        'Manual CSV reconciliation replaced by automated daily audit reports',
        'Sync issues surface immediately as actionable alerts instead of customer complaints',
      ],
    },
    techPartner: {
      team: 'Integration Maintenance & Ops Partner',
      handoff: '24/7 Sync Reliability, API Upgrades & Sole Tech Ownership',
      headline: 'Maintaining every ERP, POS, and Shopify connector as sole tech partner',
      summary: 'Retail integrations live in a moving ecosystem—Shopify deprecates API versions, ERPs upgrade, and new stores open. We stayed on as their sole technology partner to maintain every connector, onboard new retail locations, and keep stock sync reliable every day.',
      retainerScope: [
        ['API Version & Schema Care', 'Proactive Shopify API upgrades and ERP/POS connector updates before deprecations hit'],
        ['Store & Channel Expansion', 'Onboarding new physical shop locations and additional sales channels into the ownership map'],
        ['Queue & Reconciliation Ops', 'Alert triage, dead-letter recovery, and ongoing AWS infrastructure patching'],
        ['Single Technical Partner', 'One accountable engineering team across storefront webhooks, middleware, and cloud'],
      ],
      continuousCare: [
        'Continuous sync health monitoring and automated daily reconciliation verification',
        'Rapid support whenever ERP or POS vendors ship schema or export changes',
        'Ongoing improvements to pick-up-in-store and warehouse workflows',
      ],
    },
  },

  'multi-restaurant-ordering-platform': {
    seoTitle: 'Online Ordering Platform for a Multi-Outlet Restaurant Chain: Case Study',
    seoDescription: 'How arcvel unified delivery-app orders, direct ordering, and outlet menus through discovery, scope gathering, solutioning, Next.js/Node.js build, and resilient DevOps rollout.',
    engagementNote: 'Multi-outlet hospitality · Phased kitchen rollout',
    discovery: {
      team: 'Discovery Lead & Product Engineer',
      handoff: 'Kitchen Service Observation & Channel Friction Brief',
      headline: 'Watching real dinner rushes to see why tablets and menus broke down',
      summary: 'A multi-outlet restaurant chain managed separate tablets for each delivery aggregator alongside phone orders. During discovery, we spent service hours inside two kitchens and saw staff re-keying tickets while prices and sold-out items drifted across apps.',
      painPoints: [
        'Kitchen staff juggled multiple aggregator tablets during peak service, causing missed or delayed tickets',
        'Marking an item sold out meant updating four separate portals per outlet',
        'Repeat customers ordered via high-commission third-party apps because no fast direct channel existed',
      ],
      opportunities: [
        'Normalise every delivery aggregator, direct web, and table QR order into one clean kitchen queue',
        'Centralise menu management with per-outlet pricing and instant one-click item 86-ing',
        'Launch a fast branded direct ordering flow to shift repeat orders away from commissions',
      ],
      constraints: [
        'Kitchen screens must be ultra-legible and operable with zero clutter during rush hours',
        'Several outlets experience intermittent Wi-Fi and cellular drops',
        'Delivery aggregator APIs impose strict webhook acknowledgement SLAs and menu-sync limits',
      ],
    },
    scopeGathering: {
      team: 'Engagement Partner & Hospitality Lead',
      handoff: 'Phased Outlet Rollout & Scope Agreement',
      headline: 'Sequencing aggregator intake first, then direct and QR ordering',
      summary: 'We weighed off-the-shelf tablet aggregators against a unified ordering platform and scoped a phased rollout: unify delivery webhooks and the kitchen display first, then layer direct web and table QR ordering on the same core.',
      options: [
        { name: 'Unified ordering platform + KDS', recommended: true, why: 'Merges every channel into one kitchen queue while giving the chain direct ordering and central menu control.' },
        { name: 'Off-the-shelf aggregator tablet tool', why: 'Consolidates third-party tickets, but offers no branded direct ordering or flexible outlet menu logic.' },
        { name: 'Separate per-channel fixes', why: 'Leaves staff managing multiple tablets and manually syncing menus.' },
      ],
      agreedScope: [
        'Normalised order-intake service for delivery platforms, direct web, and QR table orders',
        'Offline-tolerant Kitchen Display System (KDS) per outlet',
        'Central menu manager with per-outlet price overrides and global sold-out toggles',
        'Outlet and channel sales reporting',
      ],
      heldForLater: [
        'Automated kitchen prep-time AI forecasting (deferred until historical KDS timestamps accumulated)',
      ],
    },
    solutioningTeam: {
      team: 'Solution Architects & Real-Time Systems Lead',
      handoff: 'Canonical Order Schema & Offline-Sync Blueprint',
      headline: 'Normalising every delivery platform into one canonical kitchen order',
      summary: 'Our solutioning team defined a single canonical order and menu schema plus an optimistic offline queue on the kitchen client so flaky outlet internet never dropped an active ticket.',
      decisions: [
        ['Canonical order adapter pattern', 'Each delivery app webhook maps into one strict internal order shape, keeping the kitchen UI completely channel-agnostic.'],
        ['Local-first KDS action queue', 'Kitchen status taps save locally first and replay cleanly when outlet connectivity returns.'],
        ['Propagated sold-out state', 'Toggling an item unavailable triggers debounced menu-availability pushes across every connected aggregator and the direct storefront.'],
      ],
      architecture: [
        ['Ordering & KDS UI', 'Next.js responsive storefront, QR table menu, and high-contrast kitchen display'],
        ['Order & Menu Service', 'Node.js API handling aggregator webhooks, state transitions, and menu sync'],
        ['Database', 'PostgreSQL storing outlets, menu hierarchies, overrides, and order history'],
        ['Resilience', 'Client-side action queue and heartbeat monitoring per outlet display'],
      ],
    },
    devTeam: {
      team: 'Full-Stack & Real-Time Engineers',
      handoff: 'Pilot-Ready Ordering App, Menu Admin & KDS',
      headline: 'Building the kitchen display, menu engine, and direct storefront together',
      summary: 'Our dev team built the canonical order service and tested kitchen display ergonomics directly with shift leads before launching the customer-facing direct web and QR menus.',
      velocityPractices: [
        'Mock webhook simulator replaying peak-dinner order bursts across multiple outlets',
        'Shared menu pricing & availability engine powering web, QR, and aggregator syncs identically',
        'Touch-optimised KDS controls tested under simulated connection drops',
      ],
      delivered: [
        ['Single kitchen queue', 'All delivery-app, web, and QR tickets rendered in one priority-ordered KDS view'],
        ['Branded direct ordering', 'Fast mobile checkout under the restaurant chain’s own domain'],
        ['Central menu & overrides', 'One catalogue with per-outlet pricing, tax rules, and instant sold-out propagation'],
        ['Table QR ordering', 'Per-table QR codes routing straight to the outlet’s live menu and kitchen queue'],
        ['Channel & outlet reporting', 'Unified sales and order-volume visibility across outlets and time slots'],
      ],
    },
    devopsTeam: {
      team: 'DevOps & Field Rollout Team',
      handoff: 'Pilot-to-Chain Deployment & Outlet Health Monitoring',
      headline: 'Rolling out outlet by outlet with live webhook and KDS monitoring',
      summary: 'Our DevOps team deployed the platform with per-outlet health checks and led a staged rollout—starting with one pilot kitchen during a quiet shift before expanding across the chain.',
      infraOwnership: [
        ['Webhook & SLA Monitoring', 'Alerts on aggregator webhook latency or failed menu pushes before orders are impacted'],
        ['Outlet Connectivity Telemetry', 'Live heartbeat status for every kitchen screen so support spots offline outlets early'],
        ['Staged Feature Rollout', 'Per-outlet feature flags enabling quiet pilot launches without touching live sister stores'],
      ],
      launchSteps: [
        'Ran a full-service pilot at one outlet with engineering support on standby',
        'Trained kitchen and front-of-house teams during quiet shifts before weekend rushes',
        'Trained the central operations team on menu overrides and reporting, then rolled out outlet by outlet',
      ],
      outcomeSummary: 'Every channel lands in one kitchen queue, menus stay aligned everywhere, and the chain now owns a direct ordering relationship with repeat guests.',
      changes: [
        'Missed orders and tablet juggling during dinner service eliminated',
        'Menus, prices, and sold-out items stay consistent across every delivery app and outlet',
        'Repeat customers now have a fast direct ordering option owned by the brand',
      ],
    },
    techPartner: {
      team: 'Hospitality Platform Maintenance Squad',
      handoff: 'New Outlet Rollouts, Aggregator Care & Sole Tech Partner',
      headline: 'Supporting new outlets and platform maintenance as sole tech partner',
      summary: 'Hospitality runs seven days a week. We remained the chain’s sole technology partner—maintaining delivery-app webhooks as partners change specs, onboarding every new restaurant outlet, and evolving the direct ordering experience.',
      retainerScope: [
        ['Aggregator API Maintenance', 'Fast updates whenever delivery platforms modify menu-sync rules or webhook payloads'],
        ['New Outlet Onboarding', 'Turnkey provisioning for new kitchens, QR table kits, and outlet pricing overrides'],
        ['Direct Ordering Growth', 'Ongoing checkout, loyalty, and menu UX improvements to grow commission-free orders'],
        ['Infrastructure & Uptime Care', 'Weekend service monitoring, PostgreSQL maintenance, and zero-downtime releases'],
      ],
      continuousCare: [
        'Dedicated engineering partner across KDS, direct web ordering, and backend webhooks',
        'Proactive health checks before weekend dinner peaks and holiday menus',
        'Continuous feature rollout without managing multiple contractors',
      ],
    },
  },
}
