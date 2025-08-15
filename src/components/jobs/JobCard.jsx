import Tag from '../ui/Tag'

function formatDate(iso){
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, { year:'numeric', month:'short', day:'numeric' })
}

export default function JobCard({ job }){
  return (
    <div className="card p-3">
      <div className="d-flex flex-wrap justify-content-between align-items-start">
        <div className="me-3">
          <h5 className="mb-1">{job.title}</h5>
          <div className="small muted">{job.company} • {job.location}</div>
          <div className="mt-2">
            {job.skills.map(s => <Tag key={s} label={s} />)}
          </div>
        </div>
        <div className="text-end">
          <span className="badge bg-light text-dark me-2">{job.type}</span>
          <div className="small muted">Posted {formatDate(job.posted)}</div>
          <button className="btn btn-sm btn-brand mt-2">Apply</button>
        </div>
      </div>
    </div>
  )
}
