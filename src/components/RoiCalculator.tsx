import { FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import { useSearch } from '@tanstack/react-router'
import { submitRoiReport } from '../lib/api'
import { calculateRoi, formatRand, roiLines, typicalRoiInputs, type RoiInputs } from '../lib/calculations'
import { getTrackingFields } from '../lib/tracking'
import { track } from '../lib/analytics'
import { EyeChart } from './EyeChart'
import { Range } from './Range'

const MONEY_FIELDS = [
  { key: 'averageVisitValue', label: 'Average visit value' },
  { key: 'yearlyTurnover', label: 'Yearly turnover' },
  { key: 'averageOutstandingBalance', label: 'Average balance on uncollected glasses' },
  { key: 'staffCostPerHour', label: 'Front desk cost an hour' },
] as const

/** Shows 3,000,000 at rest and plain digits while typing, so the cursor never jumps. */
function MoneyField({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  const [draft, setDraft] = useState<string>()
  return (
    <label className="field">
      <span>{label}</span>
      <span className="field__money">
        <b aria-hidden="true">R</b>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={draft ?? value.toLocaleString('en-US')}
          onFocus={() => setDraft(String(value))}
          onBlur={() => setDraft(undefined)}
          onChange={(event) => { const digits = event.target.value.replace(/\D/g, '').slice(0, 9); setDraft(digits); onChange(Number(digits)) }}
        />
      </span>
    </label>
  )
}

export function RoiCalculator() {
  const params = useSearch({ from: "/roi" })
  const [inputs, setInputs] = useState<RoiInputs>(() => {
    const patients = Number(params.patients)
    return patients > 0 ? { ...typicalRoiInputs, patientsPerMonth: Math.min(patients, 2000) } : typicalRoiInputs
  })
  const [email, setEmail] = useState('')
  const [reportState, setReportState] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const [barShown, setBarShown] = useState(false)
  const fields = useRef<HTMLDivElement>(null)
  const answer = useRef<HTMLDivElement>(null)
  const result = useMemo(() => calculateRoi(inputs), [inputs])
  const set = (key: keyof RoiInputs) => (value: number) => setInputs((current) => ({ ...current, [key]: value }))

  useEffect(() => {
    const id = window.setTimeout(() => track('roi_calculated', { total: Math.round(result.total) }), 600)
    return () => window.clearTimeout(id)
  }, [result.total])

  // On phones the total follows the visitor down the fields, until the full result is on screen.
  useEffect(() => {
    const total = answer.current?.querySelector('li')
    if (!fields.current || !total) return
    const seen = new Map<Element, boolean>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => seen.set(entry.target, entry.isIntersecting))
      setBarShown(Boolean(fields.current && seen.get(fields.current)) && !seen.get(total))
    }, { rootMargin: '0px 0px -72px' })
    observer.observe(fields.current)
    observer.observe(total)
    return () => observer.disconnect()
  }, [])

  async function sendReport(event: FormEvent) {
    event.preventDefault(); setReportState('loading'); setError('')
    try {
      await submitRoiReport({ ...getTrackingFields('/roi'), email, inputs, result })
      setReportState('sent'); track('roi_report_sent', { total: Math.round(result.total) })
    } catch (cause) { setReportState('error'); setError(cause instanceof Error ? cause.message : 'The report did not send. Please try again.') }
  }

  return (
    <div className="roi">
      <div className="roi__inputs" ref={fields}>
        <h2>Your practice</h2>
        <Range label="Patients a month" min={50} max={2000} step={10} value={inputs.patientsPerMonth} onChange={set('patientsPerMonth')} />
        <Range label="No-show rate today" display={`${inputs.currentNoShowRate}%`} min={0} max={30} value={inputs.currentNoShowRate} onChange={set('currentNoShowRate')} />
        <div className="roi__money">{MONEY_FIELDS.map((field) => <MoneyField key={field.key} label={field.label} value={inputs[field.key]} onChange={set(field.key)} />)}</div>
      </div>

      <div className="roi__result" ref={answer}>
        <EyeChart total={{ key: 'total', label: 'Estimated value a year', working: 'All five lines together', value: result.total }} lines={roiLines(inputs, result)} />
      </div>

      <form className="roi__report" onSubmit={sendReport}>
        <label htmlFor="report-email">Email me this estimate</label>
        {reportState === 'sent'
          ? <p role="status">Thanks. We will send the breakdown to {email}.</p>
          : <div>
            <input id="report-email" required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@practice.co.za" />
            <button className="button button--primary" type="submit" disabled={reportState === 'loading'}>{reportState === 'loading' ? 'Sending' : 'Send it'}</button>
          </div>}
        {reportState === 'error' && <p className="form-error" role="alert">{error}</p>}
      </form>

      <p className="roi__bar" data-on={barShown} aria-hidden="true"><span>Estimated value a year</span><strong>{formatRand(result.total)}</strong></p>
    </div>
  )
}
