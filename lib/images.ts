// Photography used across the site. Every image is from Unsplash under the
// Unsplash License (free for commercial use, no attribution required — see
// https://unsplash.com/license). Files are self-hosted in /public/images;
// `source` records the original photo so it can be re-fetched or swapped.
export type SiteImage = { src: string; alt: string; source: string }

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
  '/d2c': unsplashImg('industry-d2c', 'Founder checking an order on a phone while packing parcels', 'photo-1770013413878-2530e2c3d82b'),
  '/industries/fintech': unsplashImg('industry-fintech', 'Customer paying by phone at a contactless card terminal', 'photo-1556742077-0a6b6a4a4ac4'),
  '/industries/healthcare': unsplashImg('industry-healthcare', 'Nurse taking a patient reading with a handheld device in a clinic', 'photo-1711397818267-4d90734b0e47'),
  '/industries/saas-startups': unsplashImg('industry-saas', 'Product team reviewing work together on laptops in a bright office', 'photo-1690378820474-b468b8ee64d3'),
  '/industries/logistics': unsplashImg('industry-logistics', 'Warehouse worker in a hard hat checking stock on the shelves', 'photo-1709803857195-dbd9eb6dc4bf'),
  '/industries/professional-services': unsplashImg('industry-professional-services', 'Consultant taking notes during a client meeting at a laptop', 'photo-1551836022-d5d88e9218df'),
}

// One photograph per project card on /work, keyed by project title.

// One photograph per project on /work, keyed by project title. They show the
// setting each system runs in (a shopper, a stockroom, a kitchen counter), not
// the client's own screens, which stay private.
export const workImages: Record<string, SiteImage> = {
  'Shopify Store for a Clothing Brand': unsplashImg('work-apparel', 'Product photoshoot in a studio with a rack of clothing', 'photo-1758613655581-0e3491b0f556'),
  'Headless Shopify + Strapi for a Skincare Brand': unsplashImg('work-skincare', 'Row of amber skincare bottles and jars', 'photo-1718490953028-021d352b14fd'),
  'Retail Operations Integration': unsplashImg('work-retail-ops', 'Store staff checking an inventory list on a tablet', 'photo-1697545805858-556ce0a508cc'),
  'AI Operations Platform': unsplashImg('work-ai', 'Operations floor with staff working across multiple monitors', 'photo-1580795479225-c50ab8c3348d'),
  'Scalable SaaS Platform': unsplashImg('work-saas', 'Person reviewing analytics charts on a laptop', 'photo-1763038311036-6d18805537e5'),
  'Ordering Platform for a Multi-Restaurant Chain': unsplashImg('work-restaurant', 'Cooks preparing orders at the pass in a busy restaurant kitchen', 'photo-1651977560788-98792cd34da0'),
}
