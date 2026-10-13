import type { Metadata } from 'next'

export function pageMetadata(title: string, description: string, path = ''): Metadata {
  const fullTitle = `${title} | Arcvel`
  const ogImage = '/opengraph-image'
  return { title: { absolute: fullTitle }, description, alternates: { canonical: `https://arcvel.tech${path}` }, openGraph: { title: fullTitle, description, type: 'website', url: `https://arcvel.tech${path}`, siteName: 'Arcvel AI Solutions', images: [ogImage] }, twitter: { card: 'summary_large_image', title: fullTitle, description, images: [ogImage] } }
}

// BreadcrumbList JSON-LD for nested pages; Home is prepended. Paths are site-relative.
export function breadcrumbJsonLd(trail: [name: string, path: string][]) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `https://arcvel.tech${path}` })) }
}
