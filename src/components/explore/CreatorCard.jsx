import { Link } from 'react-router-dom'
import Tag from '../ui/Tag'

export default function CreatorCard({ creator }){
  return (
    <div className="card h-100">
      <div className="card-body">
        <div className="d-flex align-items-center mb-3">
          <img src={creator.avatar} alt={creator.name} className="avatar me-3" />
          <div>
            <div className="fw-semibold">{creator.name}</div>
            <div className="small muted">{creator.role} • {creator.location}</div>
          </div>
        </div>

        <div className="mb-3">
          {creator.skills.map(s => <Tag key={s} label={s} />)}
        </div>

        <div className="d-flex align-items-center justify-content-between">
          <div className="small muted">{creator.followers} followers</div>
          <Link className="btn btn-sm btn-outline-secondary" to={`/profile/${creator.id}`}>View Profile</Link>
        </div>
      </div>
    </div>
  )
}
