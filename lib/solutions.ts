// Solution detail content. Read by app/solutions/[slug] and by the site menu.
import type { SiteImage } from '@/lib/images'
import { serviceImages, solutionImages as img } from '@/lib/images'

export type Solution = {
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

export const solutionData: Record<string, Solution> = {
  'ai-automation': {
    title: 'AI agent development for real business workflows.',
    copy: 'We build AI agents, copilots, and retrieval (RAG) systems on OpenAI, Anthropic, and open-source models. Each one ships with evals, guardrails, and logging, so you can trust it in production, not just in a demo.',
    eyebrow: 'AI AGENTS & AGENTIC AUTOMATION',
    seoTitle: 'AI Agent Development & Automation Services',
    seoDescription: 'AI agent development: production-grade multi-agent systems, RAG pipelines, and LLM copilots on OpenAI, Anthropic, and open models—with evals and guardrails.',
    items: ['Autonomous AI agents', 'Multi-agent systems', 'RAG & retrieval pipelines', 'AI copilots & assistants', 'MCP & tool-use', 'Function calling', 'Workflow automation', 'Document intelligence', 'Voice & chat agents', 'Model fine-tuning', 'Evals & guardrails', 'Agent observability'],
    sections: [
      ['What we build', 'Autonomous and multi-agent systems, copilots, retrieval pipelines, tool-using agents, and document workflows—engineered to fit the way your team already works.'],
      ['How we build agents', 'We map the workflow, define where autonomy helps, prototype against real data, then ship behind clear boundaries with tool-use, memory, and human-in-the-loop control.'],
      ['Models & tooling', 'OpenAI, Anthropic Claude, and open-source models via LangChain, LlamaIndex, and the Model Context Protocol (MCP)—chosen per task, with vector databases for retrieval.'],
      ['Reliability & safety', 'Every agent ships with evaluation suites, guardrails, permission boundaries, and observability—so you can trust what it does in production, not just in a demo.'],
    ],
    outcomesTitle: 'What you get from an AI agent engagement.',
    outcomesCopy: 'A production system, not a proof of concept, scoped around the workflow you actually need automated.',
    outcomes: ['A scoped agent architecture mapped to a real workflow, not a generic chatbot', 'Production deployment with logging, guardrails, and permission boundaries', 'An evaluation suite so you can measure accuracy and regressions over time', 'Human-in-the-loop controls for anything that shouldn’t run fully autonomous', 'Documentation your team can use to extend or hand off the system', 'A clear view of model, hosting, and inference cost before you commit'],
  },
  'software-engineering': {
    title: 'Custom software and API development that holds up as you grow.',
    copy: 'SaaS platforms, portals, internal tools, and the APIs behind them. One senior team covers product, frontend, backend, integrations, testing, and deployment.',
    eyebrow: 'SOFTWARE ENGINEERING',
    seoTitle: 'Custom Software & Web App Development',
    seoDescription: 'SaaS platforms, web applications, APIs, and backend systems built with React, Next.js, TypeScript, Node.js, and Python by a senior engineering team.',
    items: ['SaaS platforms', 'Web applications', 'Backend systems', 'APIs', 'Enterprise systems', 'Third-party integrations', 'Modernization', 'Testing & DevOps'],
    sections: [
      ['A full product view', 'We connect product intent to technical decisions so the system stays useful after the first release.'],
      ['Capabilities, not logo walls', 'React, Next.js, TypeScript, Node.js, Python, PostgreSQL, MongoDB, Redis, AWS, and Docker are tools we apply when they fit.'],
      ['Built for change', 'Clear boundaries, testing, documentation, and deployment practices make the next iteration easier.'],
    ],
    outcomesTitle: 'What you get from a software engagement.',
    outcomesCopy: 'A codebase you can keep building on, not a one-off delivery that quietly becomes technical debt.',
    outcomes: ['A working product milestone you can see and test early, not just at the end', 'Architecture decisions documented so the next engineer isn’t guessing', 'Automated tests around the logic that actually needs to stay correct', 'CI/CD so releases are routine, not risky events', 'Clean handoff: source, docs, and infrastructure access—no lock-in', 'A technical point of contact who can explain every decision made'],
  },
  mobile: {
    title: 'iOS and Android app development, from first build to the app stores.',
    copy: 'Cross-platform or native mobile apps, connected cleanly to your APIs, sign-in, and payments, and built so they stay easy to change as the product grows.',
    eyebrow: 'MOBILE ENGINEERING',
    seoTitle: 'Mobile App Development: iOS, Android & Flutter',
    seoDescription: 'React Native, Flutter, iOS, and Android app development with clean API integration, authentication, payments, and confident store deployment.',
    items: ['React Native', 'Flutter', 'iOS', 'Android', 'API integration', 'Authentication', 'Payments', 'Push notifications', 'Analytics', 'App deployment'],
    sections: [
      ['Experience and systems', 'We design the mobile surface and the APIs, auth, payments, notifications, and analytics it depends on.'],
      ['Cross-platform where it helps', 'React Native and Flutter can create speed and consistency; native technologies remain available when the product needs them.'],
      ['Release with confidence', 'Testing, observability, and store deployment are part of shipping—not an afterthought.'],
    ],
    outcomesTitle: 'What you get from a mobile engagement.',
    outcomesCopy: 'A shipped app in the store, backed by the APIs, sign-in, and payments it depends on.',
    outcomes: ['A native-feeling app built in React Native, Flutter, or fully native where it matters', 'Authentication, payments, and push notifications wired to real providers, not stubs', 'API and backend integration handled as part of the same engagement', 'App Store and Google Play submission managed end-to-end', 'Crash reporting and analytics in place before launch, not after an incident', 'A maintenance plan so OS updates don’t quietly break the app'],
  },
  'cloud-devops': {
    title: 'Cloud and DevOps services that make shipping safe and routine.',
    copy: 'Cloud architecture on AWS, GCP, or Azure, deployment pipelines, and monitoring, built around your product so releases are quick, safe, and repeatable.',
    eyebrow: 'CLOUD & DEVOPS',
    seoTitle: 'Cloud & DevOps Services: AWS, CI/CD, Kubernetes',
    seoDescription: 'Cloud and DevOps services: secure CI/CD pipelines, Terraform infrastructure, Kubernetes, monitoring, and scalable AWS and Azure architecture.',
    items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Infrastructure automation', 'Monitoring & observability', 'Security & compliance', 'Cost optimization', 'Zero-downtime deployment'],
    sections: [
      ['Delivery as a capability', 'Automated testing and deployment pipelines reduce the friction between a finished change and a useful release, so shipping becomes routine instead of risky.'],
      ['Infrastructure as code', 'Environments defined in Terraform or equivalent tooling so infrastructure is versioned, reviewable, and reproducible—not a snowflake server someone configured by hand.'],
      ['Operational clarity', 'Monitoring, centralized logging, alerting, and clear runbooks help your team understand what a system is doing in production before it becomes an incident.'],
      ['Scale deliberately', 'We choose the simplest infrastructure that meets current needs, sized to real usage, with a documented path to scale further when the product actually needs it.'],
    ],
    outcomesTitle: 'What you get from a cloud & DevOps engagement.',
    outcomesCopy: 'Infrastructure your team can operate with confidence, not a black box only one person understands.',
    outcomes: ['A CI/CD pipeline so deploys are routine, tested, and reversible', 'Infrastructure defined as code (Terraform or equivalent), not manual console changes', 'Centralized monitoring, logging, and alerting before something breaks in production', 'A security and access review across cloud accounts, secrets, and permissions', 'A cost breakdown of your current cloud spend with concrete optimization options', 'Runbooks and documentation your team can actually follow without you on call'],
  },
}

/* ── Extra detail for each solution page ──────────────────────────────────
   Example builds (D2C first, then other industries), a worked example with a
   small illustrated artifact, how an engagement runs, the stack, and FAQs. */

export type SolutionExample = { image: SiteImage; industry: string; title: string; problem: string; built: string[]; stack: string[]; link?: { label: string; href: string } }
export type Artifact =
  | { kind: 'chat'; title: string; messages: { from: 'customer' | 'agent' | 'system'; text: string }[] }
  | { kind: 'code'; title: string; lines: string[] }
  | { kind: 'phone'; title: string; rows: { label: string; value: string }[]; cta: string }
  | { kind: 'log'; title: string; lines: { status: 'ok' | 'run' | 'wait'; text: string }[] }
export type SolutionExtras = {
  heroImage: SiteImage
  examplesCopy: string
  examples: SolutionExample[]
  walkthrough: { title: string; copy: string; steps: [string, string][]; artifact: Artifact }
  process: [phase: string, title: string, copy: string][]
  stackGroups: string[]
  faqs: [string, string][]
}

export const solutionExtras: Record<string, SolutionExtras> = {
  'ai-automation': {
    heroImage: serviceImages['/solutions/ai-automation'],
    examplesCopy: 'Agents we build for D2C and e-commerce brands first, and for operations-heavy teams in other industries.',
    examples: [
      {
        image: img.aiSupport,
        industry: 'D2C & e-commerce',
        title: 'Customer support agent for a Shopify brand',
        problem: '“Where is my order?”, returns, and sizing questions fill the support inbox every day.',
        built: ['Answers order, delivery, and return questions from live Shopify and courier data', 'Starts returns and exchanges inside your return policy', 'Hands refunds and angry customers to a person, with the full context attached'],
        stack: ['OpenAI / Claude', 'Shopify Admin API', 'Gorgias or Zendesk', 'RAG'],
        link: { label: 'D2C solutions', href: '/d2c' },
      },
      {
        image: img.aiCatalogue,
        industry: 'D2C & e-commerce',
        title: 'Catalogue enrichment agent',
        problem: 'Hundreds of products with thin descriptions, missing attributes, and no translations.',
        built: ['Writes on-brand product descriptions, SEO titles, and alt text', 'Fills size, material, and care attributes from supplier sheets', 'Translates listings for UK, EU, and other markets, with review before publish'],
        stack: ['LLMs', 'Shopify', 'Strapi', 'Human review queue'],
      },
      {
        image: img.aiDocuments,
        industry: 'Logistics & operations',
        title: 'Document intelligence for invoices and shipping papers',
        problem: 'Staff re-type supplier invoices, packing lists, and customs forms into the ERP.',
        built: ['Reads PDFs and scans, extracts line items, totals, and HS codes', 'Checks them against purchase orders and flags mismatches', 'Posts clean records to the ERP, with every step logged'],
        stack: ['Document AI', 'Python', 'FastAPI', 'Evals'],
        link: { label: 'Logistics', href: '/industries/logistics' },
      },
    ],
    walkthrough: {
      title: 'Example: a “where is my order?” request, end to end',
      copy: 'This is how a support agent for an online store handles one of the most common questions, and where a person stays in control.',
      steps: [
        ['Understand the request', 'The agent reads the message, finds the customer, and identifies the order.'],
        ['Check live systems', 'It pulls order status from Shopify and tracking from the courier, never guessing.'],
        ['Reply or act', 'It answers with the real delivery date, or offers a return within your policy.'],
        ['Hand off when needed', 'Refunds over a set amount, or unhappy customers, go to your team with a summary.'],
      ],
      artifact: {
        kind: 'chat',
        title: 'Support chat · online store',
        messages: [
          { from: 'customer', text: 'Hi, my order #4821 still hasn’t arrived. Can you check?' },
          { from: 'system', text: 'Looked up order #4821 in Shopify · tracking via courier API' },
          { from: 'agent', text: 'Thanks for waiting! Your order left our UK warehouse on Monday and is out for delivery today, before 6pm. Here is your tracking link.' },
          { from: 'customer', text: 'Great. If it doesn’t fit, can I swap the size?' },
          { from: 'agent', text: 'Yes, you have 30 days to exchange. Reply “exchange” after it arrives and I will set it up for you.' },
        ],
      },
    },
    process: [
      ['Week 1', 'Map the workflow', 'We pick one workflow, collect real examples, and agree what “good” looks like.'],
      ['Weeks 2–3', 'Prototype on your data', 'A working agent on real tickets or documents, scored against an evaluation set.'],
      ['Weeks 4–6', 'Ship with guardrails', 'Permissions, human hand-off, logging, and cost limits, then a staged rollout.'],
      ['Ongoing', 'Measure and improve', 'We track accuracy and cost, and extend the agent to the next workflow.'],
    ],
    stackGroups: ['AI & Machine Learning', 'Back-End', 'Databases & Data'],
    faqs: [
      ['Can an AI agent work with our Shopify store and help desk?', 'Yes. We connect agents to Shopify, Shopify Plus, and help desks like Gorgias, Zendesk, and Intercom, plus your courier and return tools, so answers come from live data.'],
      ['Which AI models do you use?', 'OpenAI, Anthropic Claude, and open-source models, chosen per task on accuracy, speed, cost, and where data can be processed. You are not locked into one provider.'],
      ['How do you keep an AI agent from making mistakes?', 'Every agent ships with an evaluation set, guardrails, permission limits, and logging. Anything risky, like refunds or account changes, can require a person to approve it.'],
      ['Do you build AI agents for companies in the US, UK, and Europe?', 'Yes. We build for brands and product teams in the US, UK, EU, and worldwide, with data processed in the region you need and GDPR, UK GDPR, and CCPA in mind.'],
    ],
  },
  'software-engineering': {
    heroImage: serviceImages['/solutions/software-engineering'],
    examplesCopy: 'Custom software for D2C and e-commerce brands that outgrow their apps, and for SaaS and service companies.',
    examples: [
      {
        image: img.swWholesale,
        industry: 'D2C & e-commerce',
        title: 'B2B wholesale portal for a D2C brand',
        problem: 'Stockists order by email and spreadsheet, so orders, pricing, and stock drift apart.',
        built: ['A portal where retailers see their own prices, stock, and order history', 'Orders sync straight into Shopify and the warehouse system', 'Invoices and payment terms per retailer, in their currency'],
        stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Shopify API'],
        link: { label: 'See our work', href: '/work' },
      },
      {
        image: img.swSaas,
        industry: 'SaaS & startups',
        title: 'Multi-tenant SaaS platform',
        problem: 'An early product built fast now struggles with new customers, roles, and data limits.',
        built: ['Tenant-aware data model with roles, SSO, and audit logs', 'Billing and plans through Stripe', 'Public API and webhooks so customers can integrate'],
        stack: ['TypeScript', 'NestJS', 'PostgreSQL', 'Redis'],
        link: { label: 'SaaS & startups', href: '/industries/saas-startups' },
      },
      {
        image: img.swInternal,
        industry: 'D2C & operations',
        title: 'Operations hub and integrations',
        problem: 'Orders, stock, and returns live in Shopify, an ERP, a 3PL, and a dozen spreadsheets.',
        built: ['One internal dashboard for orders, stock, and returns', 'Two-way sync between Shopify, ERP, and 3PL', 'Alerts when stock, orders, or syncs go wrong'],
        stack: ['React', 'Python', 'FastAPI', 'Queues'],
        link: { label: 'Retail operations case', href: '/work' },
      },
    ],
    walkthrough: {
      title: 'Example: syncing a wholesale order into Shopify',
      copy: 'A small piece of the wholesale portal above. One clear API call, validated, logged, and retried safely, so orders never go missing.',
      steps: [
        ['Retailer places an order', 'The portal checks their price list, stock, and credit limit.'],
        ['API validates and saves', 'The order is stored once, with an idempotency key, so retries never duplicate it.'],
        ['Shopify and warehouse update', 'A background job creates the Shopify order and tells the 3PL to pick it.'],
        ['Everyone sees the status', 'The retailer, your team, and the dashboard all show the same live status.'],
      ],
      artifact: {
        kind: 'code',
        title: 'POST /v1/wholesale/orders',
        lines: [
          '{',
          '  "retailer": "harbour-goods-london",',
          '  "currency": "GBP",',
          '  "lines": [',
          '    { "sku": "TEE-ORG-M", "qty": 24 },',
          '    { "sku": "HOOD-SND-L", "qty": 12 }',
          '  ]',
          '}',
          '',
          '→ 201 Created',
          '{ "id": "wo_8f21", "status": "synced_to_shopify",',
          '  "shopify_order": "#B2B-1042", "eta": "2 days" }',
        ],
      },
    },
    process: [
      ['Weeks 1–2', 'Discovery and plan', 'Goals, users, and systems mapped, with a written scope, timeline, and cost.'],
      ['Weeks 3–4', 'First working slice', 'A thin version of the product you can click through, deployed early.'],
      ['Every 2 weeks', 'Build in sprints', 'New features with tests and a demo each sprint, in your tools.'],
      ['Launch and after', 'Release and hand over', 'CI/CD, monitoring, docs, and ongoing support or a clean handover.'],
    ],
    stackGroups: ['Front-End', 'Back-End', 'Commerce & CMS'],
    faqs: [
      ['Can you build custom software around our Shopify store?', 'Yes. Wholesale portals, custom Shopify apps, operations dashboards, and integrations with ERPs, 3PLs, and marketplaces are a large part of our work for D2C and e-commerce brands.'],
      ['Which technologies do you build web software with?', 'Mostly TypeScript, React, Next.js, Node.js, and Python, on PostgreSQL. We pick what fits your product and team, and document every major decision.'],
      ['Do we own the code?', 'Yes. Code, IP, data, and infrastructure accounts are yours from day one, so you can keep building with us, in-house, or with another team.'],
      ['Do you work with companies in the US, UK, and EU?', 'Yes. We build software for companies in the US, UK, Europe, the Middle East, and Australia, with a daily overlap with your working hours and written updates.'],
    ],
  },
  mobile: {
    heroImage: serviceImages['/solutions/mobile'],
    examplesCopy: 'Mobile apps for D2C brands that want a direct line to repeat customers, and for teams that work on the move.',
    examples: [
      {
        image: img.mobShopping,
        industry: 'D2C & e-commerce',
        title: 'Shopping and loyalty app for a D2C brand',
        problem: 'Repeat customers buy through ads and email, and the brand pays for every return visit.',
        built: ['A native-feel shopping app connected to the Shopify catalogue and checkout', 'Loyalty points, early access, and wishlists', 'Push notifications for drops, back-in-stock, and abandoned carts'],
        stack: ['React Native', 'Shopify Storefront API', 'Push', 'Analytics'],
        link: { label: 'D2C solutions', href: '/d2c' },
      },
      {
        image: img.mobPayments,
        industry: 'Retail & fintech',
        title: 'In-app payments and wallets',
        problem: 'Customers want to pay fast in-app and in store, with saved cards and digital wallets.',
        built: ['Apple Pay, Google Pay, and card payments through Stripe or local gateways', 'Order and receipt history across online and in-store', 'Secure sign-in with passkeys or one-time codes'],
        stack: ['Flutter', 'Stripe', 'Node.js', 'Auth'],
        link: { label: 'Fintech', href: '/industries/fintech' },
      },
      {
        image: img.mobField,
        industry: 'Logistics & field teams',
        title: 'Field and warehouse app',
        problem: 'Drivers and pickers use paper or shared logins, so updates arrive late or not at all.',
        built: ['Offline-first task lists that sync when signal returns', 'Barcode scanning, photos, and proof of delivery', 'Live status in the office dashboard'],
        stack: ['Kotlin', 'Swift', 'Offline sync', 'REST API'],
        link: { label: 'Logistics', href: '/industries/logistics' },
      },
    ],
    walkthrough: {
      title: 'Example: a back-in-stock alert that ends in a sale',
      copy: 'One flow from the shopping app above, from a customer tapping “notify me” to a completed order.',
      steps: [
        ['Customer asks to be notified', 'A sold-out product page offers “Notify me”, saved to their account.'],
        ['Stock comes back', 'A Shopify inventory webhook triggers the alert within minutes.'],
        ['Personal push notification', 'Sent in their language and time zone, deep-linking to the product.'],
        ['One-tap checkout', 'Saved address and Apple Pay or Google Pay finish the order.'],
      ],
      artifact: {
        kind: 'phone',
        title: 'Back in stock: Linen Overshirt',
        rows: [
          { label: 'Size', value: 'M · 3 left' },
          { label: 'Colour', value: 'Sand' },
          { label: 'Delivery', value: 'Thu, free UK & EU' },
          { label: 'Points', value: '+120 loyalty points' },
        ],
        cta: 'Buy with Apple Pay',
      },
    },
    process: [
      ['Weeks 1–2', 'Product and design', 'Key journeys, screens, and the APIs the app needs, agreed in writing.'],
      ['Weeks 3–6', 'Core app build', 'Sign-in, catalogue or tasks, and payments, tested on real devices.'],
      ['Weeks 7–8', 'Beta and store review', 'TestFlight and Play testing, then App Store and Google Play submission.'],
      ['After launch', 'Grow the app', 'Crash and analytics review, OS updates, and new features.'],
    ],
    stackGroups: ['Mobile', 'Back-End', 'Commerce & CMS'],
    faqs: [
      ['Can you build a mobile app for our Shopify store?', 'Yes. We build shopping apps on the Shopify Storefront API with your catalogue, checkout, loyalty, and push notifications, so the app and the website stay in sync.'],
      ['React Native, Flutter, or native?', 'React Native or Flutter for most apps, since one codebase serves iOS and Android. We go native with Swift or Kotlin when the app needs deep device features or maximum performance.'],
      ['Do you handle App Store and Google Play release?', 'Yes. We manage builds, beta testing, store listings, review, and release, and keep the app updated for new iOS and Android versions.'],
      ['Can the app support customers in different countries?', 'Yes. Multiple languages, currencies, time zones, and local payment methods for the US, UK, EU, and other markets are planned in from the start.'],
    ],
  },
  'cloud-devops': {
    heroImage: serviceImages['/solutions/cloud-devops'],
    examplesCopy: 'Infrastructure for D2C brands with sales peaks, and for SaaS teams serving customers across regions.',
    examples: [
      {
        image: img.cloudPeak,
        industry: 'D2C & e-commerce',
        title: 'Black Friday-ready headless storefront',
        problem: 'Traffic spikes during sales and drops slow the store down, right when it matters most.',
        built: ['Edge caching and a CDN in front of the headless storefront', 'Load tests before every big sale, with autoscaling sized to them', 'Status dashboards and alerts the whole team can read'],
        stack: ['Vercel', 'AWS', 'CDN', 'Load testing'],
        link: { label: 'D2C solutions', href: '/d2c' },
      },
      {
        image: img.cloudRegions,
        industry: 'SaaS & global products',
        title: 'Multi-region setup for the US, UK, and EU',
        problem: 'Customers in Europe need their data kept in Europe, and users far away see slow pages.',
        built: ['Separate US, UK, and EU regions with data kept in place', 'Infrastructure as code, so every region is identical', 'Failover and backups tested on a schedule'],
        stack: ['AWS', 'Terraform', 'Kubernetes', 'PostgreSQL'],
        link: { label: 'SaaS & startups', href: '/industries/saas-startups' },
      },
      {
        image: img.cloudPipeline,
        industry: 'Any product team',
        title: 'CI/CD and monitoring from scratch',
        problem: 'Releases are manual, happen late at night, and nobody knows a problem exists until users complain.',
        built: ['Automated tests, preview environments, and one-click deploys', 'Zero-downtime releases with instant rollback', 'Logs, metrics, and alerts with clear runbooks'],
        stack: ['GitHub Actions', 'Docker', 'Grafana', 'Sentry'],
      },
    ],
    walkthrough: {
      title: 'Example: a release on the day of a big sale',
      copy: 'What a routine deploy looks like once pipelines and monitoring are in place: tested, gradual, and easy to undo.',
      steps: [
        ['Merge the change', 'Tests, security checks, and a preview environment run on every pull request.'],
        ['Roll out gradually', 'The new version goes to a small share of traffic first, then everyone.'],
        ['Watch the numbers', 'Error rate, speed, and checkout success are compared to the last version.'],
        ['Roll back in one step', 'If anything slips, the previous version is back in under a minute.'],
      ],
      artifact: {
        kind: 'log',
        title: 'deploy · storefront · production',
        lines: [
          { status: 'ok', text: 'Tests passed (312) · security scan clean' },
          { status: 'ok', text: 'Image built and pushed · eu-west-2, us-east-1' },
          { status: 'ok', text: 'Canary at 10% traffic · error rate 0.02%' },
          { status: 'ok', text: 'Checkout success steady · p95 load 410ms' },
          { status: 'run', text: 'Rolling out to 100% across regions…' },
          { status: 'wait', text: 'Rollback ready · previous version kept warm' },
        ],
      },
    },
    process: [
      ['Week 1', 'Audit', 'We review your cloud accounts, costs, security, and how releases happen today.'],
      ['Weeks 2–3', 'Pipelines first', 'CI/CD, preview environments, and monitoring on your main app.'],
      ['Weeks 4–6', 'Infrastructure as code', 'Environments moved into Terraform, with access and secrets cleaned up.'],
      ['Ongoing', 'Run and optimise', 'On-call support, load tests before peaks, and regular cost reviews.'],
    ],
    stackGroups: ['Cloud & DevOps', 'Databases & Data'],
    faqs: [
      ['Can you get our store ready for Black Friday and big sales?', 'Yes. We load-test your storefront and APIs, add caching and autoscaling where needed, and stay on call during the sale with dashboards and alerts.'],
      ['Which cloud providers do you work with?', 'AWS, Google Cloud, Microsoft Azure, and Vercel, managed with Terraform, Docker, and Kubernetes where it makes sense. We choose the simplest setup that fits.'],
      ['Can you host our data in the UK or EU?', 'Yes. We set up regions in the US, UK, EU, or elsewhere so customer data stays where your customers and regulations need it, in line with GDPR and UK GDPR.'],
      ['Can you reduce our cloud bill?', 'Usually. We review what you run and what you pay for, then right-size, remove waste, and use reserved or spot capacity where it is safe.'],
    ],
  },
}
