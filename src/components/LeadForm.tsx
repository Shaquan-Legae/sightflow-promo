import { FormEvent, useState, type ChangeEvent } from 'react'
import { submitLead } from '../lib/api'
import { getTrackingFields } from '../lib/tracking'
import { track } from '../lib/analytics'
import { typicalRoiInputs } from '../lib/calculations'
import { COUNTRIES, countryOptionLabel, formatInternationalPhone } from '../lib/countries'
import { CONFIG } from '../config'

type LeadFormProps = { sourcePage: string; slot?: string | undefined; onSuccess?: () => void | undefined }

export function LeadForm({ sourcePage, slot, onSuccess }: LeadFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const [countryCode, setCountryCode] = useState('ZA')
  const [form, setForm] = useState({ name: '', practice: '', town: '', branches: '1', patientsPerMonth: String(typicalRoiInputs.patientsPerMonth), phone: '', email: '', trap: '' })
  const field = (key: keyof typeof form) => ({ required: true, value: form[key], onChange: (event: ChangeEvent<HTMLInputElement>) => setForm((current) => ({ ...current, [key]: event.target.value })) })
  const internationalPhone = formatInternationalPhone(countryCode, form.phone)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setStatus('loading')
    setError('')
    try {
      await submitLead({ ...getTrackingFields(sourcePage), ...form, phone: internationalPhone, branches: Number(form.branches), patientsPerMonth: Number(form.patientsPerMonth), slot })
      setStatus('success')
      track('demo_booked', { source_page: sourcePage })
      onSuccess?.()
    } catch (cause) {
      setStatus('error')
      setError(cause instanceof Error ? cause.message : 'Your details did not send. Please check your connection and try again.')
    }
  }

  if (status === 'success') return <div className="lead-form__done" role="status"><h2>Thanks, we have your details</h2><p>We will message {internationalPhone} to agree a time that works for you.</p></div>

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <label className="sr-only" aria-hidden="true">Leave this empty<input value={form.trap} onChange={field('trap').onChange} tabIndex={-1} autoComplete="off" /></label>
      <label className="field"><span>Your Name</span><input {...field('name')} autoComplete="name" /></label>
      <label className="field"><span>Practice Name</span><input {...field('practice')} autoComplete="organization" /></label>
      <div className="field field--phone">
        <span>WhatsApp Number</span>
        <div className="phone-input">
          <select aria-label="Country code" value={countryCode} onChange={(event) => setCountryCode(event.target.value)}>
            {COUNTRIES.map((country) => <option key={country.iso} value={country.iso}>{countryOptionLabel(country)}</option>)}
          </select>
          <input required value={form.phone} onChange={field('phone').onChange} type="tel" autoComplete="tel-national" inputMode="tel" placeholder="82 123 4567" aria-label="WhatsApp Number" />
        </div>
      </div>
      <label className="field field--email"><span>Email</span><input {...field('email')} type="email" autoComplete="email" placeholder="you@practice.co.za" /></label>
      <label className="field lead-form__wide"><span>Town or City</span><input {...field('town')} autoComplete="address-level2" /></label>
      <label className="field"><span>Branches</span><input {...field('branches')} type="number" inputMode="numeric" min="1" /></label>
      <label className="field"><span>Patients a Month</span><input {...field('patientsPerMonth')} type="number" inputMode="numeric" min="0" /></label>
      {error && <p className="form-error lead-form__wide" role="alert">{error}</p>}
      <button className="button button--primary lead-form__wide" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending your details' : 'Book my demo'}</button>
      <p className="lead-form__wide">By sending this you agree that {CONFIG.site.company} may contact you about SightFlow.</p>
    </form>
  )
}
