import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SiteShell } from '@/components/site'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/metadata'
import { articles, getArticle, articleCard, dateLabel, readingTime, wordCount, articleUrl } from '@/lib/blogs'
import { ArticleCardView } from '../article-card'
import styles from '../blogs.module.css'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug)
  if (!article) return {}
  const path = articleUrl(article.slug)
  const base = pageMetadata(article.title, article.description, path)
  return {
    ...base,
    keywords: article.keywords,
    authors: [{ name: 'arcvel', url: 'https://arcvel.tech/about' }],
    robots: { index: Boolean(article.publishedAt), follow: true },
    openGraph: { type: 'article', title: article.title, description: article.description, url: 'https://arcvel.tech' + path, siteName: 'arcvel AI Solutions', images: [{ url: article.image, alt: article.imageAlt }], authors: ['arcvel'], publishedTime: article.publishedAt, modifiedTime: article.updatedAt, section: article.category, tags: article.keywords },
    twitter: { card: 'summary_large_image', title: article.title, description: article.description, images: [{ url: article.image, alt: article.imageAlt }] },
  }
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug)
  if (!article) notFound()
  const related = article.related.map(getArticle).filter(a => a !== undefined)
  const path = articleUrl(article.slug)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    image: 'https://arcvel.tech' + article.image,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { '@type': 'Organization', name: 'arcvel', url: 'https://arcvel.tech/about' },
    publisher: { '@id': 'https://arcvel.tech/#organization' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://arcvel.tech' + path },
    articleSection: article.category,
    keywords: article.keywords.join(', '),
    wordCount: wordCount(article),
    inLanguage: 'en',
  }
  const crumbs = breadcrumbJsonLd([['Insights', '/blogs'], [article.title, path]])
  const toc = [...article.sections.map(s => ({ id: s.id, title: s.title })), { id: 'faq', title: 'Frequently asked questions' }, { id: 'references', title: 'References and further reading' }]
  return (
    <SiteShell>
      <main className={styles.articlePage}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs).replace(/</g, '\\u003c') }} />
        {article.publishedAt && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />}
        <article>
          <header className={`shell ${styles.articleHeader}`} data-nav-hero>
            <Link href="/blogs" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /> All insights</Link>
            <div className={styles.articleHeading}>
              <p className={styles.articleCategory}>{article.category}</p>
              <h1>{article.title}</h1>
              <p className={styles.articleDescription}>{article.description}</p>
              <div className={styles.byline}>
                <Image src="/favicon.png" alt="" width={42} height={42} className={styles.authorMark} />
                <div><strong>arcvel</strong><p>Engineering & commerce insights</p></div>
                <div className={styles.articleDate}><time dateTime={article.updatedAt}>{dateLabel(article.updatedAt)}</time><span>{readingTime(article)} min read</span></div>
              </div>
            </div>
            <div className={styles.articleCover}><Image src={article.image} alt={article.imageAlt} fill preload sizes="(max-width: 1260px) 100vw, 1260px" /></div>
          </header>
          <div className={`shell ${styles.articleLayout}`}>
            <aside className={styles.sidebar}>
              <nav className={styles.desktopToc} aria-label="Table of contents">
                <p>In this article</p>
                <ol>{toc.map(s => <li key={s.id}><a href={'#' + s.id}>{s.title}</a></li>)}</ol>
              </nav>
              <details className={styles.mobileToc}>
                <summary>In this article</summary>
                <nav aria-label="Table of contents">
                  <ol>{toc.map(s => <li key={s.id}><a href={'#' + s.id}>{s.title}</a></li>)}</ol>
                </nav>
              </details>
              <Link href={article.service.href} className={styles.sidebarService}>{article.service.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            </aside>
            <div className={styles.prose}>
              {!article.publishedAt && <p className={styles.draftNote}>Editorial draft · updated {dateLabel(article.updatedAt)}. Publication review pending.</p>}
              <p className={styles.draftNote}><strong>Editorial note.</strong> This guide is for general information, not legal, financial or compliance advice. Examples, estimates and cover imagery are illustrative, not client results, quotations or guaranteed outcomes. Third-party features, prices and requirements can change; verify the applicable documentation and local requirements. Product names identify the products discussed and do not imply endorsement.</p>
              {article.intro.map((p,i) => <p className={i===0 ? styles.lede : undefined} key={i}>{p}</p>)}
              {article.sections.map(s => (
                <section id={s.id} key={s.id} className={styles.proseSection}>
                  <h2>{s.title}</h2>
                  {s.paragraphs.map((p,i) => <p key={i}>{p}</p>)}
                  {s.points && <ul>{s.points.map(p => <li key={p}>{p}</li>)}</ul>}
                  {s.table && <div className={styles.tableWrap} tabIndex={0} role="region" aria-label={s.table.caption}>
                    <table>
                      <caption>{s.table.caption}</caption>
                      <thead><tr>{s.table.headers.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
                      <tbody>{s.table.rows.map((r,i) => <tr key={i}>{r.map((c,j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody>
                    </table>
                  </div>}
                  {s.links && <div className={styles.sectionLinks}>{s.links.map(link => <Link key={link.href} href={link.href}>{link.label} <ArrowUpRight size={14} aria-hidden="true" /></Link>)}</div>}
                </section>
              ))}
              <section className={styles.inlineCta}>
                <h2>{article.service.heading}</h2><p>{article.service.copy}</p>
                <Link href="/contact">Start a conversation <ArrowUpRight size={18} aria-hidden="true" /></Link>
                <Link href={article.service.href} className={styles.ctaSecondary}>{article.service.label} <ArrowUpRight size={16} aria-hidden="true" /></Link>
              </section>
              <section id="faq" className={styles.proseSection}>
                <h2>Frequently asked questions</h2>
                <div className={styles.faq}>
                  {article.faq.map(f => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
                </div>
              </section>
              <section id="references" className={styles.proseSection}>
                <h2>References and further reading</h2>
                <ul className={styles.references}>{article.references.map(r => <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title} <ArrowUpRight size={15} aria-hidden="true" /></a></li>)}</ul>
              </section>
            </div>
          </div>
        </article>
        <section className={`shell ${styles.related}`} aria-labelledby="related-title">
          <div className={styles.relatedHeading}><h2 id="related-title">Related insights</h2><Link href="/blogs">All insights <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
          <div className={styles.grid}>{related.map(a => <ArticleCardView key={a.slug} article={articleCard(a)} />)}</div>
        </section>
      </main>
    </SiteShell>
  )
}
