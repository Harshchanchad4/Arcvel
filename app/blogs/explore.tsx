'use client'

import { useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { categories } from '@/lib/blogs/types'
import type { ArticleCard, Category } from '@/lib/blogs'
import { ArticleCardView } from './article-card'
import styles from './blogs.module.css'

export function Explore({ articles, featured }: { articles: ArticleCard[]; featured: ArticleCard }) {
  const [category, setCategory] = useState<Category | 'All insights'>('All insights')
  const [query, setQuery] = useState('')
  const activeFeatured = category === 'All insights' ? featured : articles.find(a => a.category === category) ?? featured
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
  const matches = articles.filter(a => (category === 'All insights' || a.category === category) &&
    terms.every(term => [a.title, a.description, a.category, ...a.keywords].join(' ').toLocaleLowerCase().includes(term)))
  const reset = () => { setCategory('All insights'); setQuery('') }

  return (
    <>
      <section className="shell" aria-label="Featured insight">
        <Link href={'/blogs/' + activeFeatured.slug} className={styles.feature}>
          <div className={styles.featureImage}>
            <Image key={activeFeatured.image} src={activeFeatured.image} alt={activeFeatured.imageAlt} fill preload={category === 'All insights'} sizes="(max-width: 760px) 100vw, 760px" />
          </div>
          <div className={styles.featureBody} aria-live="polite">
            <p className={styles.featureLabel}>Featured insight <span /></p>
            <p className={styles.featureMeta}>{activeFeatured.category} <span aria-hidden="true">/</span> {activeFeatured.minutes} min read</p>
            <h2>{activeFeatured.title}</h2>
            <p className={styles.featureDescription}>{activeFeatured.description}</p>
            <span className={styles.featureAction}>Read the insight <ArrowUpRight size={20} aria-hidden="true" /></span>
          </div>
        </Link>
      </section>
      <section className={`shell ${styles.explore}`} aria-labelledby="explore-title">
      <div className={styles.exploreHeading}>
        <h2 id="explore-title">Explore insights</h2>
        <label className={styles.search}>
          <Search size={20} aria-hidden="true" />
          <input type="search" aria-label="Search insights" placeholder="Search insights" value={query} onChange={e => setQuery(e.target.value)} />
          {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={17} /></button>}
        </label>
      </div>
      <div className={styles.filters} role="group" aria-label="Filter by topic">
        {(['All insights', ...categories] as const).map(c => (
          <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <p className={styles.results} aria-live="polite" aria-atomic="true">{matches.length} {matches.length === 1 ? 'article' : 'articles'}{category !== 'All insights' ? ` in ${category}` : ''}</p>
      {matches.length > 0 ? <div className={styles.grid}>{matches.map(a => <ArticleCardView key={a.slug} article={a} />)}</div> :
        <div className={styles.empty}><h3>No articles found.</h3><p>Try another search or choose a different topic.</p><button type="button" onClick={reset}>Clear all filters</button></div>}
      </section>
    </>
  )
}
