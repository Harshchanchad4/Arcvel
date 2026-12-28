export const categories = ['Commerce Growth', 'Shopify Engineering', 'AI Commerce', 'Business Systems', 'SaaS', 'Hospitality', 'D2C Logistics'] as const
export type Category = typeof categories[number]

export type ArticleSection = {
  id: string
  title: string
  paragraphs: string[]
  points?: string[]
  links?: { label: string; href: string }[]
  table?: { caption: string; headers: string[]; rows: string[][] }
}

export type Article = {
  slug: string
  title: string
  category: Category
  description: string
  keywords: string[]
  image: string
  imageAlt: string
  intro: string[]
  sections: ArticleSection[]
  faq: { question: string; answer: string }[]
  references: { title: string; url: string }[]
  related: string[]
  service: { label: string; href: string; heading: string; copy: string }
  publishedAt?: string
  updatedAt: string
}

export const edited = '2026-12-28'
export const d2c = { label: 'Shopify & D2C development', href: '/d2c', heading: 'Find the friction in your storefront.', copy: 'We can review your buying journey, identify the engineering work worth prioritising, and help you implement it.' }
export const automation = { label: 'AI & automation engineering', href: '/solutions/ai-automation', heading: 'Build automation around a real business problem.', copy: 'Map the workflow, define the success criteria, and connect the systems your team already uses before choosing an AI solution.' }
export const software = { label: 'Custom software engineering', href: '/solutions/software-engineering', heading: 'Turn the right requirements into working software.', copy: 'We help product teams scope, design and build systems around the business decisions that matter.' }
export const sources = {
  analytics: { title: 'Shopify Help Center — Behavior reports', url: 'https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/behaviour-reports' },
  pricing: { title: 'Shopify India — Plans and pricing', url: 'https://www.shopify.com/in/pricing' },
  headless: { title: 'Shopify developer documentation — About headless commerce', url: 'https://shopify.dev/docs/storefronts/headless/overview' },
  hydrogen: { title: 'Shopify developer documentation — Hydrogen', url: 'https://shopify.dev/docs/api/hydrogen/latest' },
  vitals: { title: 'web.dev — Core Web Vitals thresholds', url: 'https://web.dev/articles/defining-core-web-vitals-thresholds' },
  checkout: { title: 'Shopify Help Center — Customer abandons checkout', url: 'https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-abandons-checkout' },
  agentic: { title: 'Shopify Help Center — Agentic storefronts', url: 'https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts' },
  product: { title: 'Google Search Central — Product structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/product' },
  risk: { title: 'NIST — AI Risk Management Framework 1.0 (2023)', url: 'https://doi.org/10.6028/NIST.AI.100-1' },
  security: { title: 'OWASP — Application Security Verification Standard', url: 'https://devguide.owasp.org/en/03-requirements/05-asvs/' },
  hotel: { title: 'Google Hotel Center — Free booking links', url: 'https://support.google.com/hotelprices/answer/10472394' },
  advertising: { title: 'US FTC — Advertising guidance for businesses', url: 'https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business' },
  privacy: { title: 'UK ICO — Data minimisation guidance (UK GDPR)', url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/' },
  marketingUk: { title: 'UK ICO — Planning direct marketing', url: 'https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/direct-marketing-guidance/plan-direct-marketing/' },
  marketingUs: { title: 'US FTC — CAN-SPAM compliance guide', url: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business' },
  inventory: { title: 'Shopify Help Center — Inventory states', url: 'https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states' },
}
