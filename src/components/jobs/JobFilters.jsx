const TYPES = ['All','Full-time','Part-time','Freelance','Internship']

export default function JobFilters({ query, onQuery, type, onType, sort, onSort }){
  return (
    <div className="card p-3">
      <div className="row g-3">
        <div className="col-md-6">
          <input
            value={query}
            onChange={(e)=>onQuery(e.target.value)}
            className="form-control"
            placeholder="Search by title or company..."
          />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={type} onChange={(e)=>onType(e.target.value)}>
            {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={sort} onChange={(e)=>onSort(e.target.value)}>
            <option value="newest">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
          </select>
        </div>
      </div>
    </div>
  )
}
