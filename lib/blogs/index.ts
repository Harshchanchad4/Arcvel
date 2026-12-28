import { commerceArticles } from './commerce'
import { operationsArticles } from './operations'
import type { Article } from './types'

export { categories } from './types'
export type { Article, Category } from './types'

export const articles: Article[] = [...commerceArticles, ...operationsArticles]
export const featuredArticle = articles[0]
export const publishedArticles = articles.filter(a => Boolean(a.publishedAt))
export const getArticle = (slug: string) => articles.find(a => a.slug === slug)
export const articleUrl = (slug: string) => '/blogs/' + slug

export function wordCount(article: Article) {
  const parts = [...article.intro, ...article.sections.flatMap(s => [s.title, ...s.paragraphs, ...(s.points ?? []), ...(s.table ? [s.table.caption, ...s.table.headers, ...s.table.rows.flat()] : [])]), ...article.faq.flatMap(f => [f.question, f.answer])]
  return parts.join(' ').trim().split(/\s+/).length
}
export const readingTime = (article: Article) => Math.max(1, Math.ceil(wordCount(article) / 220))
export const dateLabel = (date: string) => new Intl.DateTimeFormat('en-GB', { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' }).format(new Date(date + 'T00:00:00Z'))

export function articleCard(article: Article) {
  const { slug, title, category, description, keywords, image, imageAlt, updatedAt, publishedAt } = article
  return { slug, title, category, description, keywords, image, imageAlt, updatedAt, publishedAt, minutes: readingTime(article) }
}
export type ArticleCard = ReturnType<typeof articleCard>
