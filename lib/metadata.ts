import type { Metadata } from 'next'

export function pageMetadata(title: string, description: string, path = ''): Metadata {
  const fullTitle = `${title} | Arcvel`
  const ogImage = '/opengraph-image'
  return { title: { absolute: fullTitle }, description, alternates: { canonical: `https://arcvel.tech${path}` }, openGraph: { title: fullTitle, description, type: 'website', url: `https://arcvel.tech${path}`, siteName: 'Arcvel AI Solutions', images: [ogImage] }, twitter: { card: 'summary_large_image', title: fullTitle, description, images: [ogImage] } }
}
