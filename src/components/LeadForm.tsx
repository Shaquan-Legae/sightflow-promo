import { FormEvent, useState, type ChangeEvent } from 'react'
import { submitLead } from '../lib/api'
import { getTrackingFields } from '../lib/tracking'
import { track } from '../lib/analytics'
import { typicalRoiInputs } from '../lib/calculations'
import { CONFIG } from '../config'

type LeadFormProps = { sourcePage: string; slot?: string; onSuccess?: () => void }

export function LeadForm({ sourcePage, slot, onSuccess }: LeadFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', practice: '', town: '', branches: '1', patientsPerMonth: String(typicalRoiInputs.patientsPerMonth), phone: '', email: '' })
  const field = (key: keyof typeof form) => ({ required: true, value: form[key], onChange: (event: ChangeEvent<HTMLInputElement>) => setForm((current) => ({ ...current, [key]: event.target.value })) })

  async function handleSubmit(event: FormEvent) {
    event.preventDefault(); setStatus('loading'); setError('')
    try {
      await submitLead({ ...getTrackingFields(sourcePage), ...form, branches: Number(form.branches), patientsPerMonth: Number(form.patientsPerMonth), slot })
      setStatus('success'); track('demo_booked', { source_page: sourcePage }); onSuccess?.()
    } catch (cause) { setStatus('error'); setError(cause instanceof Error ? cause.message : 'Your details did not send. Please check your connection and try again.') }
  }

  if (status === 'success') return <div className="lead-form__done" role="status"><h2>Thanks, we have your details</h2><p>We will message {form.phone} to agree a time that works for you.</p></div>

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <label className="field"><span>Your name</span><input {...field('name')} autoComplete="name" /></label>
      <label className="field"><span>Practice name</span><input {...field('practice')} autoComplete="organization" /></label>
      <label className="field"><span>WhatsApp number</span><input {...field('phone')} type="tel" autoComplete="tel" placeholder="082 123 4567" /></label>
      <label className="field"><span>Email</span><input {...field('email')} type="email" autoComplete="email" placeholder="you@practice.co.za" /></label>
      <label className="field lead-form__wide"><span>Town or city</span><input {...field('town')} autoComplete="address-level2" /></label>
      <label className="field"><span>Branches</span><input {...field('branches')} type="number" inputMode="numeric" min="1" /></label>
      <label className="field"><span>Patients a month</span><input {...field('patientsPerMonth')} type="number" inputMode="numeric" min="0" /></label>
      {error && <p className="form-error lead-form__wide" role="alert">{error}</p>}
      <button className="button button--primary lead-form__wide" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending your details' : 'Book my demo'}</button>
      <p className="lead-form__wide">By sending this you agree that {CONFIG.site.company} may contact you about SightFlow.</p>
    </form>
  )
}
