import type { Metadata } from 'next'
import { SiteShell, CTA } from '@/components/site'
import { pageMetadata } from '@/lib/metadata'
import { articles, articleCard, featuredArticle, publishedArticles } from '@/lib/blogs'
import { Explore } from './explore'
import styles from './blogs.module.css'

const description = 'Practical guides on Shopify development, D2C commerce growth, AI automation, CRM and custom software engineering from arcvel.'
const baseMetadata = pageMetadata('Insights — D2C, Shopify & AI Commerce', description, '/blogs')
export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, images: [featuredArticle.image] },
  twitter: { ...baseMetadata.twitter, card: 'summary_large_image', images: [featuredArticle.image] },
  robots: { index: publishedArticles.length > 0, follow: true },
}

export default function BlogsPage() {
  return (
    <SiteShell>
      <main className={styles.page}>
        <header className={`shell ${styles.intro}`} data-nav-hero>
          <h1>Insights<span>.</span></h1>
          <p>Practical ideas for building better commerce experiences, more useful software and more intelligent businesses.</p>
        </header>
        <Explore articles={articles.map(articleCard)} featured={articleCard(featuredArticle)} />
        <CTA title="Let’s solve what’s next." copy="Working through a commerce, CRM or product challenge? Start with the problem. We’ll help you identify the work worth doing." />
      </main>
    </SiteShell>
  )
}
