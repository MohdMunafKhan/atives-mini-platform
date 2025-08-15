export default function ProfileHeader({ creator, bio, links }){
  return (
    <div className="card p-3">
      <div className="d-flex flex-column flex-md-row align-items-md-center">
        <img src={creator.avatar} alt={creator.name} className="avatar me-md-3 mb-3 mb-md-0" />
        <div className="flex-grow-1">
          <h4 className="mb-1">{creator.name}</h4>
          <div className="muted">{creator.role} • {creator.location}</div>
          <div className="small muted mt-2">{creator.followers} followers</div>
        </div>
        <div className="mt-3 mt-md-0">
          <a href={links.website} target="_blank" rel="noreferrer" className="btn btn-outline-secondary btn-sm me-2">Website</a>
          <a href={links.instagram} target="_blank" rel="noreferrer" className="btn btn-outline-secondary btn-sm">Instagram</a>
        </div>
      </div>
      <p className="mb-0 mt-3">{bio}</p>
    </div>
  )
}
