import Link from 'next/link'
import { ArrowRight, Briefcase, Clock, MapPin } from 'lucide-react'

/** The fields a role card needs — kept small so it can be passed to client components. */
export type JobCardData = {
  slug: string
  code: string
  role: string
  team: string
  type: string
  location: string
  experience: string
  summary: string
}

export function JobCard({ job, index }: { job: JobCardData; index: number }) {
  return (
    <Link href={`/careers/${job.slug}`} className="job-card">
      <span className="job-card-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <div className="job-card-top">
        <span className="job-card-team">{job.team}</span>
        <span className="job-card-code">{job.code}</span>
      </div>
      <h3>{job.role}</h3>
      <p>{job.summary}</p>
      <ul className="job-card-meta">
        <li><MapPin className="size-3.5" aria-hidden="true" />{job.location}</li>
        <li><Briefcase className="size-3.5" aria-hidden="true" />{job.type}</li>
        <li><Clock className="size-3.5" aria-hidden="true" />{job.experience}</li>
      </ul>
      <span className="job-card-cta">View role <ArrowRight className="size-4" aria-hidden="true" /></span>
    </Link>
  )
}
