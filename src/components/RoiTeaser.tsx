import { useState } from 'react'
import { calculateRoi, formatRand, typicalRoiInputs } from '../lib/calculations'
import { ButtonLink } from './Primitives'
import { Range } from './Range'

export function RoiTeaser() {
  const [patientsPerMonth, setPatients] = useState(typicalRoiInputs.patientsPerMonth)
  const total = calculateRoi({ ...typicalRoiInputs, patientsPerMonth }).total
  return (
    <section className="section section--highlight">
      <div className="container teaser">
        <div>
          <h2>What would it be for your practice?</h2>
          <p>Slide to the number of patients you see in a month. The full calculator lets you change the other five numbers too.</p>
        </div>
        <div>
          <Range label="Patients a month" min={50} max={1200} step={10} value={patientsPerMonth} onChange={setPatients} />
          <p className="teaser__total"><strong>{formatRand(total)}</strong> a year, estimated</p>
          <ButtonLink href={`/roi?patients=${patientsPerMonth}`}>Use all my numbers</ButtonLink>
        </div>
      </div>
    </section>
  )
}
