const ALL_SKILLS = ['UX','UI','Figma','Branding','Logo','Photography','Video Editing','Illustrator','Premiere Pro','Content']

export default function StepTwo({ data, setData, back, finish }){
  const toggleSkill = (s) => {
    const set = new Set(data.skills)
    set.has(s) ? set.delete(s) : set.add(s)
    setData({...data, skills: Array.from(set)})
  }

  return (
    <form onSubmit={(e)=>{ e.preventDefault(); finish(); }}>
      <div className="mb-3">
        <label className="form-label">Select your skills</label>
        <div className="d-flex flex-wrap">
          {ALL_SKILLS.map(s => (
            <button
              type="button"
              key={s}
              className={`btn btn-sm me-2 mb-2 ${data.skills.includes(s) ? 'btn-accent' : 'btn-outline-secondary'}`}
              onClick={()=>toggleSkill(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Short bio</label>
        <textarea className="form-control" rows="3" value={data.bio} onChange={e=>setData({...data, bio:e.target.value})} />
      </div>

      <div className="d-flex gap-2">
        <button type="button" className="btn btn-outline-secondary" onClick={back}>Back</button>
        <button className="btn btn-brand">Finish</button>
      </div>
    </form>
  )
}
