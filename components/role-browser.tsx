'use client'
import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { JobCard, type JobCardData } from '@/components/job-card'

const ALL = 'All'
const unique = (values: string[]) => [ALL, ...Array.from(new Set(values))]

/** Searchable, filterable grid of open roles on /careers. */
export function RoleBrowser({ jobs }: { jobs: JobCardData[] }) {
  const [query, setQuery] = useState('')
  const [team, setTeam] = useState(ALL)
  const [type, setType] = useState(ALL)
  const [location, setLocation] = useState(ALL)

  const filters = [
    { label: 'Team', options: unique(jobs.map(j => j.team)), value: team, set: setTeam },
    { label: 'Type', options: unique(jobs.map(j => j.type)), value: type, set: setType },
    { label: 'Location', options: unique(jobs.map(j => j.location)), value: location, set: setLocation },
  ].filter(f => f.options.length > 2) // a filter with one real option filters nothing

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return jobs.filter(j =>
      (team === ALL || j.team === team)
      && (type === ALL || j.type === type)
      && (location === ALL || j.location === location)
      && (!q || `${j.role} ${j.team} ${j.code} ${j.summary}`.toLowerCase().includes(q)))
  }, [jobs, query, team, type, location])

  const filtered = query !== '' || team !== ALL || type !== ALL || location !== ALL
  function reset() {
    setQuery('')
    setTeam(ALL)
    setType(ALL)
    setLocation(ALL)
  }

  return (
    <div className="role-browser">
      <div className="role-filters">
        <label className="role-search">
          <Search className="size-4" aria-hidden="true" />
          <span className="sr-only">Search roles</span>
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search roles, teams or IDs…" />
        </label>
        {filters.map(f => (
          <div className="role-filter-group" role="group" aria-label={f.label} key={f.label}>
            <span className="role-filter-label">{f.label}</span>
            {f.options.map(option => (
              <button type="button" key={option} className="role-chip" aria-pressed={f.value === option} onClick={() => f.set(option)}>{option}</button>
            ))}
          </div>
        ))}
      </div>

      <div className="role-browser-bar" aria-live="polite">
        <span>Showing <strong>{String(visible.length).padStart(2, '0')}</strong> of {String(jobs.length).padStart(2, '0')} roles</span>
        {filtered && <button type="button" className="role-reset" onClick={reset}><X className="size-3.5" aria-hidden="true" /> Clear filters</button>}
      </div>

      {visible.length > 0 ? (
        <div className="job-grid">
          {visible.map(job => <JobCard job={job} index={jobs.indexOf(job)} key={job.slug} />)}
        </div>
      ) : (
        <div className="role-no-match">
          <p>No roles match those filters.</p>
          <button type="button" className="role-reset" onClick={reset}>Clear filters</button>
        </div>
      )}
    </div>
  )
}
