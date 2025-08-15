import { useMemo, useState } from 'react'
import jobs from '../../data/jobs.json'
import JobCard from './JobCard'
import JobFilters from './JobFilters'
import EmptyState from '../ui/EmptyState'

export default function JobsBoard(){
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')
  const [sort, setSort] = useState('newest')

  const results = useMemo(() => {
    let list = [...jobs]
    // search
    if(query.trim()){
      const q = query.toLowerCase()
      list = list.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q)
      )
    }
    // type filter
    if(type !== 'All'){
      list = list.filter(j => j.type === type)
    }
    // sort
    list.sort((a,b) => {
      const da = new Date(a.posted).getTime()
      const db = new Date(b.posted).getTime()
      return sort === 'newest' ? db - da : da - db
    })
    return list
  }, [query, type, sort])

  return (
    <section className="section">
      <div className="container">
        <header className="mb-4">
          <h2 className="section-title">Jobs Board</h2>
          <p className="muted mb-0">Find roles, gigs, and collabs tailored for creatives</p>
        </header>

        <JobFilters
          query={query} onQuery={setQuery}
          type={type} onType={setType}
          sort={sort} onSort={setSort}
        />

        <div className="mt-4">
          {results.length === 0 ? (
            <EmptyState title="No jobs found" subtitle="Try different filters or keywords." />
          ) : (
            <div className="d-grid gap-3">
              {results.map(j => <JobCard key={j.id} job={j} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
