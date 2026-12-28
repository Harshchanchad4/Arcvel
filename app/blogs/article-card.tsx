import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { ArticleCard } from '@/lib/blogs'
import styles from './blogs.module.css'

export function ArticleCardView({ article }: { article: ArticleCard }) {
  return (
    <article className={styles.card}>
      <Link href={'/blogs/' + article.slug} className={styles.cardLink}>
        <div className={styles.cardMedia}>
          <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" />
        </div>
        <div className={styles.cardBody}>
          <div className={styles.cardMeta}><span>{article.category}</span><span>{article.minutes} min read</span></div>
          <h3>{article.title}</h3>
          <p>{article.description}</p>
          <span className={styles.cardAction}>Read article <ArrowUpRight size={17} aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
  )
}
