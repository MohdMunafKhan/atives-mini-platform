import { useState } from 'react'
import StepOne from './StepOne'
import StepTwo from './StepTwo'
import { useNavigate } from 'react-router-dom'

export default function Onboarding(){
  const [data, setData] = useState({ name:'', role:'', location:'', skills:[], bio:'' })
  const [step, setStep] = useState(1)
  const navigate = useNavigate()

  const next = () => setStep(s => s+1)
  const back = () => setStep(s => s-1)

  const finish = () => {
    localStorage.setItem('atives.user', JSON.stringify(data))
    navigate('/')
  }

  return (
    <section className="section">
      <div className="container" style={{maxWidth: 720}}>
        <header className="mb-4">
          <h2 className="section-title">Onboarding</h2>
          <p className="muted mb-0">Step {step} of 2</p>
        </header>

        <div className="card p-3">
          {step === 1 && <StepOne data={data} setData={setData} next={next} />}
          {step === 2 && <StepTwo data={data} setData={setData} back={back} finish={finish} />}
        </div>

        <button className="btn btn-link mt-3" onClick={()=>navigate('/')}>Skip</button>
      </div>
    </section>
  )
}
