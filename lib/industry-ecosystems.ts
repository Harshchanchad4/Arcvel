export interface EcosystemTool {
  name: string
  category: string
  icon?: string
}

export interface IndustryEcosystemData {
  eyebrow?: string
  title: string
  copy: string
  tools: EcosystemTool[]
}

const DEFAULT_TITLE = "We're at the very heart of the ecosystem"
const DEFAULT_COPY =
  "There's no one way to build a business. No single tool, route, or system works for everyone. That's why we stay unbiased and flexible. Our expertise spans across platforms, tools, and technologies, allowing us to design solutions tailored to your needs."

export const industryEcosystems: Record<string, IndustryEcosystemData> = {
  d2c: {
    title: DEFAULT_TITLE,
    copy: DEFAULT_COPY,
    tools: [
      { name: 'Shopify', category: 'Storefront & commerce', icon: 'shopify' },
      { name: 'WooCommerce', category: 'WordPress commerce', icon: 'woocommerce' },
      { name: 'BigCommerce', category: 'Enterprise & headless', icon: 'bigcommerce' },
      { name: 'Stripe', category: 'Global payments', icon: 'stripe' },
      { name: 'PayPal', category: 'Global checkout & wallet', icon: 'paypal' },
      { name: 'Razorpay', category: 'Payments & checkout', icon: 'razorpay' },
      { name: 'Klaviyo', category: 'Email & SMS retention', icon: 'klaviyo' },
      { name: 'Gorgias', category: 'E-commerce helpdesk', icon: 'gorgias' },
      { name: 'Recharge', category: 'Subscriptions & retention', icon: 'recharge' },
      { name: 'Shiprocket', category: 'Shipping & fulfillment', icon: 'shiprocket' },
      { name: 'Freshworks', category: 'CRM & support', icon: 'freshworks' },
      { name: 'HubSpot', category: 'CRM & retention', icon: 'hubspot' },
    ],
  },
  'crm-development': {
    title: DEFAULT_TITLE,
    copy: DEFAULT_COPY,
    tools: [
      { name: 'Salesforce', category: 'Enterprise & Sales CRM', icon: 'salesforce' },
      { name: 'HubSpot', category: 'B2B & D2C CRM', icon: 'hubspot' },
      { name: 'Dynamics 365', category: 'Microsoft CRM & ERP' },
      { name: 'SAP', category: 'Enterprise ERP & MRP', icon: 'sap' },
      { name: 'NetSuite', category: 'Cloud ERP & orders' },
      { name: 'Odoo', category: 'Modular ERP & CRM', icon: 'odoo' },
      { name: 'Shopify', category: 'D2C storefront & orders', icon: 'shopify' },
      { name: 'Zendesk', category: 'Customer service & SLAs', icon: 'zendesk' },
    ],
  },
  travel: {
    title: DEFAULT_TITLE,
    copy: DEFAULT_COPY,
    tools: [
      { name: 'Amadeus', category: 'Global Distribution System' },
      { name: 'Sabre', category: 'Air & travel GDS' },
      { name: 'Oracle OPERA', category: 'Enterprise hotel PMS' },
      { name: 'Cloudbeds', category: 'Hotel & hostel PMS' },
      { name: 'Stripe', category: 'Global payments', icon: 'stripe' },
      { name: 'Google Maps', category: 'Maps & itineraries', icon: 'googlemaps' },
    ],
  },
  'saas-startups': {
    title: DEFAULT_TITLE,
    copy: DEFAULT_COPY,
    tools: [
      { name: 'Stripe', category: 'Subscriptions & billing', icon: 'stripe' },
      { name: 'Auth0', category: 'Identity & access', icon: 'auth0' },
      { name: 'Clerk', category: 'Auth & multi-tenancy', icon: 'clerk' },
      { name: 'PostHog', category: 'Analytics & flags', icon: 'posthog' },
      { name: 'Mixpanel', category: 'Product analytics', icon: 'mixpanel' },
      { name: 'HubSpot', category: 'Inbound & sales CRM', icon: 'hubspot' },
      { name: 'Intercom', category: 'In-app support & AI', icon: 'intercom' },
      { name: 'Slack', category: 'Notifications & workflows', icon: 'slack' },
    ],
  },
  logistics: {
    title: DEFAULT_TITLE,
    copy: DEFAULT_COPY,
    tools: [
      { name: 'FedEx', category: 'Global parcel & freight', icon: 'fedex' },
      { name: 'UPS', category: 'Carrier & tracking APIs', icon: 'ups' },
      { name: 'DHL', category: 'International express & freight', icon: 'dhl' },
      { name: 'SAP', category: 'Enterprise supply chain', icon: 'sap' },
      { name: 'NetSuite', category: 'Inventory & ERP' },
      { name: 'Samsara', category: 'Fleet & ELD telematics' },
      { name: 'Google Maps', category: 'Routing & dispatch', icon: 'googlemaps' },
    ],
  },
  'professional-services': {
    title: DEFAULT_TITLE,
    copy: DEFAULT_COPY,
    tools: [
      { name: 'Microsoft 365', category: 'Docs, mail & Teams' },
      { name: 'Google Workspace', category: 'Drive, docs & mail' },
      { name: 'DocuSign', category: 'E-signatures & intake', icon: 'docusign' },
      { name: 'Clio', category: 'Legal practice management' },
      { name: 'QuickBooks', category: 'Accounting & billing', icon: 'quickbooks' },
      { name: 'Salesforce', category: 'Enterprise client CRM', icon: 'salesforce' },
    ],
  },
}
