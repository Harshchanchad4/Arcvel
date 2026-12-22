
'use client'

import { useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import { motion } from 'motion/react'
import { Search, X } from 'lucide-react'
import { JobCard, type JobCardData } from '@/components/job-card'

const ALL = 'All'

const unique = (values: string[]) => [
  ALL,
  ...Array.from(new Set(values)),
]

type Dim = 'team' | 'type' | 'location'

type Filter = {
  key: Dim
  label: string
  value: string
  set: Dispatch<SetStateAction<string>>
  options: string[]
}

function matches(
  job: JobCardData,
  sel: {
    team: string
    type: string
    location: string
    query: string
  }
) {
  const q = sel.query

  return (
    (sel.team === ALL || job.team === sel.team) &&
    (sel.type === ALL || job.type === sel.type) &&
    (sel.location === ALL || job.location === sel.location) &&
    (!q ||
      `${job.role} ${job.team} ${job.type} ${job.location} ${job.experience} ${job.code} ${job.summary}`
        .toLowerCase()
        .includes(q))
  )
}

/** Searchable, filterable grid of open roles on /careers. */
export function RoleBrowser({ jobs }: { jobs: JobCardData[] }) {
  const [query, setQuery] = useState('')
  const [team, setTeam] = useState(ALL)
  const [type, setType] = useState(ALL)
  const [location, setLocation] = useState(ALL)

  const visible = useMemo(() => {
    const sel = {
      team,
      type,
      location,
      query: query.trim().toLowerCase(),
    }

    return jobs.filter(job => matches(job, sel))
  }, [jobs, team, type, location, query])

  const allFilters: Filter[] = [
    {
      key: 'team',
      label: 'Team',
      value: team,
      set: setTeam,
      options: unique(jobs.map(j => j.team)),
    },
    {
      key: 'type',
      label: 'Type',
      value: type,
      set: setType,
      options: unique(jobs.map(j => j.type)),
    },
    {
      key: 'location',
      label: 'Location',
      value: location,
      set: setLocation,
      options: unique(jobs.map(j => j.location)),
    },
  ]
  const filters = allFilters.filter(f => f.options.length > 2)

  const filtered =
    query !== '' ||
    team !== ALL ||
    type !== ALL ||
    location !== ALL

  function reset() {
    setQuery('')
    setTeam(ALL)
    setType(ALL)
    setLocation(ALL)
  }

  function pick(
    dim: Dim,
    option: string,
    current: string,
    set: Dispatch<SetStateAction<string>>
  ) {
    const nextValue = option === current ? ALL : option

    const sel = {
      team,
      type,
      location,
      query: query.trim().toLowerCase(),
      [dim]: nextValue,
    }

    if (
      nextValue !== ALL &&
      !jobs.some(job => matches(job, sel))
    ) {
      setTeam(dim === 'team' ? nextValue : ALL)
      setType(dim === 'type' ? nextValue : ALL)
      setLocation(dim === 'location' ? nextValue : ALL)
      return
    }

    set(nextValue)
  }

  return (
    <div className="role-browser">
      <div className="role-filters">
        <label className="role-search">
          <Search className="size-4" aria-hidden="true" />

          <span className="sr-only">Search roles</span>

          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search roles, teams or IDs…"
          />
        </label>

        {filters.map(f => (
          <div
            className="role-filter-group"
            role="group"
            aria-label={f.label}
            key={f.label}
          >
            <span className="role-filter-label">
              {f.label}
            </span>

            <div className="role-chips">
              {f.options.map(option => {
                const available =
                  option === ALL ||
                  jobs.some(job =>
                    matches(job, {
                      team,
                      type,
                      location,
                      query: query.trim().toLowerCase(),
                      [f.key]: option,
                    })
                  )

                return (
                  <button
                    type="button"
                    key={option}
                    className="role-chip"
                    aria-pressed={f.value === option}
                    disabled={!available}
                    onClick={() =>
                      pick(f.key, option, f.value, f.set)
                    }
                  >
                    {option}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="role-browser-bar" aria-live="polite">
        <span>
          Showing <strong>{visible.length}</strong> of {jobs.length} roles
        </span>

        {filtered && (
          <button
            type="button"
            className="role-reset"
            onClick={reset}
          >
            <X className="size-3.5" aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <div className="job-grid">
          {visible.map((job, i) => (
            <motion.div
              key={job.slug}
              className="flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(i, 5) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <JobCard
                job={job}
                index={jobs.findIndex(j => j.slug === job.slug)}
              />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="role-no-match">
          <p>No roles match those filters.</p>

          <button
            type="button"
            className="role-reset"
            onClick={reset}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
