'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import type { Project } from '@/lib/work'

export interface WorkListItem extends Project {
  imageSrc: string
  imageAlt: string
  hasCaseStudy: boolean
}

export function WorkAnimatedList({ items }: { items: WorkListItem[] }) {
  return (
    <div className="work-list">
      {items.map((item, i) => (
        <motion.article
          key={item.title}
          className="work-row"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, delay: Math.min(i * 0.06, 0.18), ease: [0.16, 1, 0.3, 1] }}
        >
          {item.hasCaseStudy ? (
            <Link href={`/work/${item.slug}`} className="work-media" tabIndex={-1} aria-hidden="true">
              <Image src={item.imageSrc} alt="" fill sizes="(max-width: 900px) 100vw, 560px" />
            </Link>
          ) : (
            <div className="work-media">
              <Image src={item.imageSrc} alt={item.imageAlt} fill sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          )}

          <div className="work-body">
            <p className="work-meta">
              {item.proposed && 'MVP concept · '}
              {item.category} · {item.sector}
            </p>
            <h3>
              {item.hasCaseStudy ? <Link href={`/work/${item.slug}`}>{item.title}</Link> : item.title}
            </h3>
            {item.metric && (
              <p className="work-metric">
                <strong>{item.metric.value}</strong> {item.metric.label}
              </p>
            )}
            <p className="work-result">{item.result}</p>

            <dl className="work-details">
              <div>
                <dt>The challenge</dt>
                <dd>{item.problem}</dd>
              </div>
              <div>
                <dt>{item.proposed ? 'Proposed build' : 'What we built'}</dt>
                <dd>
                  {item.solution}
                  {item.highlights && (
                    <ul>
                      {item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </dd>
              </div>
            </dl>

            {item.quote && (
              <figure className="work-quote">
                <blockquote>&ldquo;{item.quote.text}&rdquo;</blockquote>
                <figcaption>{item.quote.by}</figcaption>
              </figure>
            )}

            <ul className="work-stack" aria-label={item.proposed ? 'Planned integrations' : 'Technology'}>
              {item.technology.split(' · ').map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            {item.hasCaseStudy && (
              <Link href={`/work/${item.slug}`} className="card-link work-read">
                <span>{item.proposed ? 'Explore the MVP' : 'Read the case study'}</span>
                <ArrowRight className="size-4 work-read-arrow" aria-hidden="true" />
              </Link>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  )
}
