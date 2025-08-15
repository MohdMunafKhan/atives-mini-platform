export default function StepOne({ data, setData, next }){
  return (
    <form onSubmit={(e)=>{ e.preventDefault(); next(); }}>
      <div className="mb-3">
        <label className="form-label">Your name</label>
        <input className="form-control" value={data.name} onChange={e=>setData({...data, name:e.target.value})} required/>
      </div>
      <div className="mb-3">
        <label className="form-label">Role</label>
        <input className="form-control" value={data.role} onChange={e=>setData({...data, role:e.target.value})} required/>
      </div>
      <div className="mb-3">
        <label className="form-label">Location</label>
        <input className="form-control" value={data.location} onChange={e=>setData({...data, location:e.target.value})} />
      </div>
      <button className="btn btn-brand">Continue</button>
    </form>
  )
}
