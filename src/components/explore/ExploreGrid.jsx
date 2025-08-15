import { useMemo, useState } from 'react'
import creators from '../../data/creators.json'
import CreatorCard from './CreatorCard'

export default function ExploreGrid(){
  const [skill, setSkill] = useState('All')

  const allSkills = useMemo(() => {
    const set = new Set()
    creators.forEach(c => c.skills.forEach(s => set.add(s)))
    return ['All', ...Array.from(set)]
  }, [])

  const list = useMemo(() => {
    if(skill === 'All') return creators
    return creators.filter(c => c.skills.includes(skill))
  }, [skill])

  return (
    <section className="section">
      <div className="container">
        <header className="mb-4 d-flex flex-wrap justify-content-between align-items-end">
          <div>
            <h2 className="section-title">Explore Creators</h2>
            <p className="muted mb-0">Discover members, portfolios, and resources</p>
          </div>
          <div style={{minWidth:220}}>
            <select className="form-select" value={skill} onChange={e=>setSkill(e.target.value)}>
              {allSkills.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </header>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
          {list.map(c => (
            <div className="col" key={c.id}>
              <CreatorCard creator={c} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
