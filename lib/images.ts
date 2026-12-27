// Photography used across the site. Stock photos are from Unsplash under the
// Unsplash License (free for commercial use, no attribution required — see
// https://unsplash.com/license). Files are self-hosted in /public/images;
// `source` records the original photo so it can be re-fetched or swapped.
export type SiteImage = { src: string; alt: string; source: string; thumbnailSrc?: string }

const unsplash = (id: string) => `https://unsplash.com/photos/${id}`

export const images = {
  teamPlanning: { src: '/images/team-planning.webp', alt: 'Six colleagues working through a plan together around a conference table', source: unsplash('photo-1781246212288-7fa538344718') },
  teamCafe: { src: '/images/team-cafe.webp', alt: 'Colleagues sharing lunch and laughing around an office table', source: unsplash('flagged/photo-1564697259787-6fc88465d327') },
  engineersPairing: { src: '/images/engineers-pairing.webp', alt: 'Two developers reviewing code together at a monitor', source: unsplash('photo-1531482615713-2afd69097998') },
} satisfies Record<string, SiteImage>

// One photograph per industry, keyed by the industry's route. Shown on that
// industry's page and on its card on /industries.
const unsplashImg = (file: string, alt: string, id: string): SiteImage => ({ src: `/images/${file}.webp`, alt, source: unsplash(id) })

export const industryImages: Record<string, SiteImage> = {
  '/d2c': { src: '/images/d2c-brand-systems-banner.webp', alt: 'D2C merchandiser arranging fashion, beauty, wellness and packaged goods for an online brand', source: 'Generated campaign asset — Magnific, arcvel D2C category-atlas brief' },
  '/industries/crm-development': { src: '/images/industry-crm-development.webp', alt: 'Manufacturing workbench and production floor with a CRM dashboard for quotes and customer accounts', source: 'Generated campaign asset — arcvel manufacturing and D2C CRM brief' },
  '/industries/travel': { src: '/images/industry-travel-booking.webp', alt: 'Couple using a phone beside a lake in Queenstown, with a mobile travel booking website shown alongside them', source: 'Generated illustration for arcvel — Queenstown travel booking concept' },
  '/industries/saas-startups': { src: '/images/industry-saas-premium.webp', alt: 'SaaS product team collaborating around a product analytics prototype', source: 'Generated campaign asset — arcvel SaaS product team brief' },
  '/industries/logistics': { src: '/images/industry-logistics-premium.webp', alt: 'Logistics operations lead checking inventory and dispatch in a modern fulfillment center', source: 'Generated campaign asset — arcvel logistics operations brief' },
  '/industries/professional-services': { src: '/images/industry-professional-services-premium.webp', alt: 'Senior consultant and client reviewing a decision framework in a premium meeting room', source: 'Generated campaign asset — arcvel professional services brief' },
}

// One photograph per project card on /work, keyed by project title.

// One photograph per project on /work, keyed by project title. They show the
// setting each system runs in (a shopper, a stockroom, a kitchen counter), not
// the client's own screens, which stay private.
export const workImages: Record<string, SiteImage> = {
  'Shopify Store for a Clothing Brand': { src: '/images/work-apparel-banner.jpg', thumbnailSrc: '/images/work-apparel-thumb.webp', alt: 'Two fashion models in a designed fashion campaign set, one standing and one seated in a chair', source: 'Generated campaign asset selected from Magnific' },
  'Headless Shopify + Strapi for a Skincare Brand': { src: '/images/work-skincare-model.webp', thumbnailSrc: '/images/work-skincare-thumb.webp', alt: 'Male model holding an amber skincare serum bottle', source: 'Generated editorial illustration for arcvel' },
  'Retail Operations Integration': { src: '/images/work-retail-ops-banner.webp', thumbnailSrc: '/images/work-retail-ops-thumb.webp', alt: 'Retail worker scanning merchandise at a stock counter', source: 'Generated editorial illustration for arcvel' },
  'AI Operations Platform': { src: '/images/work-ai-operations-platform.webp', thumbnailSrc: '/images/work-ai-operations-platform-thumb.webp', alt: 'Operations specialist reviewing document intake, AI workflow automation and human review in an operations workspace', source: 'User-provided case-study hero asset' },
  'Logistics-integrated CRM for a fashion brand': { src: '/images/work-fashion-crm-banner.webp', thumbnailSrc: '/images/work-fashion-crm-thumb.webp', alt: 'Two apparel workers checking a tablet and sorting garments at a dispatch counter', source: 'Generated editorial illustration for arcvel' },
  'Ordering Platform for a Multi-Restaurant Chain': { src: '/images/work-restaurant-banner.webp', thumbnailSrc: '/images/work-restaurant-thumb.webp', alt: 'Chef packing a takeaway order next to a kitchen terminal', source: 'Generated editorial illustration for arcvel' },
}

// One photograph per service row on the homepage, keyed by the service's route.
export const serviceImages: Record<string, SiteImage> = {
  '/industries/crm-development': industryImages['/industries/crm-development'],
  '/d2c': { src: '/images/d2c-premium-mall-banner.webp', alt: 'Premium multi-floor mall filled with fashion, beauty, wellness, home, electronics, jewellery and kids D2C storefronts', source: 'Generated campaign asset — arcvel D2C multi-brand mall brief' },
  '/solutions/ai-automation': { src: '/images/sol-ai-automation-workflow-banner.webp', alt: 'D2C operations team moving spreadsheets, order lists and manual work into approved AI workflows', source: 'Generated campaign asset — arcvel spreadsheet-to-AI automation brief' },
  '/solutions/software-engineering': { src: '/images/sol-software-premium-store-banner.webp', alt: 'Customer purchasing at a premium store counter while a seller uses the brand web app on a tablet', source: 'Generated campaign asset — Magnific, arcvel premium-store software brief' },
  '/solutions/mobile': { src: '/images/sol-mobile-app-mockup-banner.webp', alt: 'Customer using a D2C shopping app beside a full premium mobile app mockup', source: 'Generated campaign asset — Magnific, arcvel premium mobile app mockup brief' },
  '/solutions/cloud-devops': { src: '/images/sol-cloud-modern-datacenter-banner.webp', alt: 'Professional infrastructure engineer reviewing a modern server aisle in a high-density data center', source: 'Generated campaign asset — Magnific, arcvel modern data-center brief' },
  '/services#capabilities': { src: '/images/d2c-data-analytics-banner.webp', alt: 'D2C commerce team reviewing revenue, retention, inventory and demand analytics in one workspace', source: 'Generated campaign asset — arcvel trusted commerce analytics brief' },
  '/recruitment': { src: '/images/recruitment-premium-office-banner.webp', alt: 'Senior engineers collaborating around a shared product table in a premium modern office', source: 'Generated campaign asset — arcvel dedicated engineers office brief' },
}

// Example builds on each /solutions page: three per solution, keyed by file name.
export const solutionImages = {
  aiSupport: unsplashImg('sol-ai-support', 'Support agent answering a customer chat on a phone beside a laptop', 'photo-1563986768609-322da13575f3'),
  aiCatalogue: unsplashImg('sol-ai-catalogue', 'Red and black shopping bags laid out on a dark surface', 'photo-1607082348824-0a96f2a4b9da'),
  aiDocuments: unsplashImg('sol-ai-documents', 'Fulfilment warehouse with rows of shelving stacked with parcels', 'photo-1586528116311-ad8dd3c8310d'),
  swWholesale: unsplashImg('sol-sw-wholesale', 'Open sign hanging in the window of a small shop', 'photo-1472851294608-062f824d29cc'),
  swSaas: unsplashImg('sol-sw-saas', 'Laptop showing a SaaS analytics dashboard with charts', 'photo-1460925895917-afdab827c52f'),
  swInternal: unsplashImg('sol-sw-internal', 'Laptop on a sofa showing an internal reporting dashboard', 'photo-1504868584819-f8e8b4b6d7e3'),
  mobShopping: unsplashImg('sol-mob-shopping', 'Hand holding a phone with a mobile app dashboard open', 'photo-1551650975-87deedd944c3'),
  mobPayments: unsplashImg('sol-mob-payments', 'Customer paying by phone at a shop counter', 'photo-1556742049-0cfed4f6a45d'),
  mobField: unsplashImg('sol-mob-field', 'Person working on a tablet with a keyboard cover', 'photo-1573164713714-d95e436ab8d6'),
  cloudPeak: unsplashImg('sol-cloud-peak', 'Shopper entering card details to pay online on a laptop', 'photo-1563013544-824ae1b704d3'),
  cloudRegions: unsplashImg('sol-cloud-regions', 'Earth at night from orbit with city lights across continents', 'photo-1451187580459-43490279c0fa'),
  cloudPipeline: unsplashImg('sol-cloud-pipeline', 'Network switch with blue cables plugged into numbered ports', 'photo-1544197150-b99a580bb7a8'),
} satisfies Record<string, SiteImage>
