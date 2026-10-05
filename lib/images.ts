// Photography used across the site. Every image is from Unsplash under the
// Unsplash License (free for commercial use, no attribution required — see
// https://unsplash.com/license). Files are self-hosted in /public/images;
// `source` records the original photo so it can be re-fetched or swapped.
export type SiteImage = { src: string; alt: string; source: string }

const unsplash = (id: string) => `https://unsplash.com/photos/${id}`

export const images = {
  teamPlanning: { src: '/images/team-planning.webp', alt: 'Team planning a project with sticky notes on a wall', source: unsplash('photo-1552664730-d307ca884978') },
  teamCafe: { src: '/images/team-cafe.webp', alt: 'Small team collaborating on laptops in a relaxed workspace', source: unsplash('photo-1521737604893-d14cc237f11d') },
  engineersPairing: { src: '/images/engineers-pairing.webp', alt: 'Two developers reviewing code together at a monitor', source: unsplash('photo-1531482615713-2afd69097998') },
} satisfies Record<string, SiteImage>

// One photograph per industry, keyed by the industry's route. Shown on that
// industry's page and on its card on /industries.
const unsplashImg = (file: string, alt: string, id: string): SiteImage => ({ src: `/images/${file}.webp`, alt, source: unsplash(id) })

export const industryImages: Record<string, SiteImage> = {
  '/d2c': unsplashImg('industry-d2c', 'Apparel boutique with clothing displayed on shelves and racks', 'photo-1441986300917-64674bd600d8'),
  '/industries/fintech': unsplashImg('industry-fintech', 'Trading terminal showing live price charts and an order book', 'photo-1590283603385-17ffb3a7f29f'),
  '/industries/healthcare': unsplashImg('industry-healthcare', 'Doctor in a white coat with a stethoscope using a smartphone', 'photo-1576091160399-112ba8d25d1d'),
  '/industries/saas-startups': unsplashImg('industry-saas', 'Startup team discussing a product plan at a whiteboard', 'photo-1557804506-669a67965ba0'),
  '/industries/logistics': unsplashImg('industry-logistics', 'Aerial view of a container port with cranes and stacked shipping containers', 'photo-1494412574643-ff11b0a5c1c3'),
  '/industries/professional-services': unsplashImg('industry-professional-services', 'Professional reviewing and signing a document', 'photo-1450101499163-c8848c66ca85'),
}

// One photograph per project card on /work, keyed by project title.
export const workImages: Record<string, SiteImage> = {
  'Shopify Store for a Clothing Brand': unsplashImg('work-apparel', 'Rack of folded-sleeve t-shirts in assorted colours', 'photo-1489987707025-afc232f7ea0f'),
  'Headless Shopify + Strapi for a Skincare Brand': unsplashImg('work-skincare', 'Unlabelled serum dropper bottle on a wooden tray beside eucalyptus', 'photo-1617897903246-719242758050'),
  'Retail Operations Integration': unsplashImg('work-retail-ops', 'Warehouse aisle with stocked shelving on both sides', 'photo-1553413077-190dd305871c'),
  'AI Operations Platform': unsplashImg('work-ai', 'Abstract 3D render of connected glass nodes', 'photo-1655720828018-edd2daec9349'),
  'Scalable SaaS Platform': unsplashImg('work-saas', 'Analytics dashboard with usage charts on a laptop', 'photo-1551288049-bebda4e38f71'),
  'Ordering Platform for a Multi-Restaurant Chain': unsplashImg('work-restaurant', 'Delivery rider on a scooter carrying a food box through city traffic at night', 'photo-1617347454431-f49d7ff5c3b1'),
}
