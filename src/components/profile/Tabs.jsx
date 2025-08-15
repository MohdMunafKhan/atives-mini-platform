import { useState } from 'react'

export default function Tabs({ tabs = [], children }){
  const [active, setActive] = useState(0)

  return (
    <div>
      <ul className="nav nav-pills tabs mb-3">
        {tabs.map((t, i) => (
          <li className="nav-item" key={t}>
            <button
              className={`nav-link ${active === i ? 'active' : ''}`}
              onClick={()=>setActive(i)}
              type="button"
            >
              {t}
            </button>
          </li>
        ))}
      </ul>

      <div>
        {Array.isArray(children) ? children[active] : children}
      </div>
    </div>
  )
}
