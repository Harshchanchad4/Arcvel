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

// Photos supplied by Arcvel rather than Unsplash.
const supplied = (file: string, alt: string): SiteImage => ({ src: `/images/${file}.webp`, alt, source: 'Supplied by Arcvel' })

// One photograph per D2C category in the homepage categories section, keyed by category name.
export const categoryImages: Record<string, SiteImage> = {
  'Fashion & Apparel': unsplashImg('cat-fashion', 'Clothing boutique with rails of shirts and jackets', 'photo-1441984904996-e0b6ba687e04'),
  'Beauty & Skincare': unsplashImg('cat-beauty', 'Hand reaching for a jar of cream beside a serum bottle and sheet mask', 'photo-1552046122-03184de85e08'),
  'Food & Beverage': unsplashImg('cat-food-beans', 'Roasted coffee beans spilling from a tin onto a table', 'photo-1628925618955-3b835829b79e'),
  'Health & Wellness': unsplashImg('cat-wellness-softgels', 'Open palm holding a handful of supplement softgels and tablets', 'photo-1556739664-787e863d09c4'),
  'Home & Living': unsplashImg('cat-home', 'Bright living room with a grey sofa, side tables, and plants', 'photo-1583847268964-b28dc8f51f92'),
  'Electronics & Gadgets': supplied('cat-electronics-desk', 'Tablet with keyboard, headphones, and a phone laid out on a desk'),
  'Jewellery & Accessories': supplied('cat-jewellery-bracelets', 'Hand showing a stack of fine gold bracelets on the wrist'),
  'Baby & Kids': supplied('cat-kids-care', 'Basket of baby care products beside soft toys and stacking rings'),
}

// One photograph per service row on the homepage, keyed by the service's route.
export const serviceImages: Record<string, SiteImage> = {
  '/solutions/ai-automation': unsplashImg('svc-ai', 'Support headset resting beside an open laptop', 'photo-1553775282-20af80779df7'),
  '/solutions/software-engineering': unsplashImg('svc-software', 'Laptop screen showing colourful source code', 'photo-1607799279861-4dd421887fb3'),
  '/solutions/mobile': unsplashImg('svc-mobile', 'Person using a shopping app on a smartphone', 'photo-1512428559087-560fa5ceab42'),
  '/solutions/cloud-devops': unsplashImg('svc-cloud', 'Server rack with neatly routed network cables', 'photo-1558494949-ef010cbdcc31'),
  '/services#capabilities': unsplashImg('svc-data', 'Analytics dashboard with charts on a laptop', 'photo-1551288049-bebda4e38f71'),
  '/recruitment': images.engineersPairing,
}

// One photograph per card in the homepage differentiators carousel, keyed by card title.
export const differentiatorImages: Record<string, SiteImage> = {
  'Senior engineers only': unsplashImg('diff-senior', 'Four colleagues looking at a laptop together at a meeting table', 'photo-1603201667230-bd139210db18'),
  'We know D2C': unsplashImg('diff-d2c', 'Person handing over a sealed cardboard parcel', 'photo-1566576721346-d4a3b4eaeb55'),
  'One team, end to end': unsplashImg('diff-end-to-end', 'Hand pointing at product wireframes pinned to a wall', 'photo-1531403009284-440f080d1e12'),
  'AI in how we build': unsplashImg('diff-ai-collab', 'A robot hand and a human hand reaching toward the letters AI', 'photo-1694903089438-bf28d4697d9a'),
  'Plans in writing': unsplashImg('diff-plan', 'Person writing on a printed document with a pen', 'photo-1450101499163-c8848c66ca85'),
  'Inside your team’s rhythm': unsplashImg('diff-remote', 'Laptop on a video call with a coffee mug beside it', 'photo-1606770347238-77fcfd29906c'),
}
