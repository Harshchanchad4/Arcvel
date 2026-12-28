import { getCareerOpenings } from '@/lib/careers'
import { caseStudies } from '@/lib/case-studies'
import { industryLinks } from '@/lib/site-data'
import type { MetadataRoute } from 'next'
import { publishedArticles, articleUrl } from '@/lib/blogs'
// No lastModified: it would only be the build time, and Google ignores lastmod that isn't accurate.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> { const careerOpenings=await getCareerOpenings(); const routes=['/','/d2c','/recruitment','/services','/solutions','/solutions/ai-automation','/solutions/software-engineering','/solutions/mobile','/solutions/cloud-devops','/industries',...industryLinks.filter(({ href }) => href.startsWith('/industries/')).map(({ href }) => href),'/careers','/careers/apply',...careerOpenings.map(job=>`/careers/${job.slug}`),'/about',...(publishedArticles.length ? ['/blogs', ...publishedArticles.map(a => articleUrl(a.slug))] : []),'/work',...Object.keys(caseStudies).map(slug=>`/work/${slug}`),'/contact']; return routes.map(route=>({url:`https://arcvel.tech${route}`,changeFrequency:'monthly',priority:route==='/'?1:route==='/d2c'?.9:route==='/recruitment'?.8:.7})) }
