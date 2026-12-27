'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/work'
import styles from '@/app/work/work.module.css'

export interface WorkListItem extends Project {
  imageSrc: string
  imageAlt: string
  hasCaseStudy: boolean
}

const categoryLabels: Record<string, string> = {
  D2C: 'D2C commerce',
  CRM: 'CRM concepts',
  'AI & Automation': 'AI & automation',
  'Food & Hospitality': 'Food & hospitality',
}


export function WorkAnimatedList({ items }: { items: WorkListItem[] }) {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(items.map(item => item.category))]
  const visible = category === 'All' ? items : items.filter(item => item.category === category)

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {categories.map(value => (
            <button key={value} type="button" aria-pressed={category === value} aria-controls="work-results" onClick={() => setCategory(value)}>
              {categoryLabels[value] ?? value}
            </button>
          ))}
        </div>
        <p role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
      </div>
      <div id="work-results" className={styles.grid}>
        {visible.map((item, index) => {
          const featured = category === 'All' && index === 0
          const content = (
            <>
              <div className={styles.media}>
                <Image src={item.imageSrc} alt={item.imageAlt} fill sizes={featured ? '(max-width: 760px) 100vw, 630px' : '(max-width: 760px) 100vw, (max-width: 1023px) 50vw, 420px'} />
              </div>
              <div className={styles.body}>
                <p className={styles.sector}>{item.sector}{item.proposed && <span>Proposed concept</span>}</p>
                <h2>{item.title}</h2>
                <p>{item.problem}</p>
                <p>{item.solution}</p>
                {item.hasCaseStudy && <span className={styles.read}>{item.proposed ? 'Explore the concept' : 'Read case study'} <ArrowUpRight size={16} aria-hidden="true" /></span>}
              </div>
            </>
          )
          return (
            <article key={item.slug} className={featured ? styles.featured : undefined}>
              {item.hasCaseStudy
                ? <Link className={styles.card} href={`/work/${item.slug}`}>{content}</Link>
                : <div className={styles.card}>{content}</div>}
            </article>
          )
        })}
      </div>
    </>
  )
}
