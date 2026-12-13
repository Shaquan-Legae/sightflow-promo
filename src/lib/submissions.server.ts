import { createClient } from '@supabase/supabase-js'
import { notifyOwner } from '@lovable.dev/email-js'
import type { Database } from '../integrations/supabase/types'
import { calculateRoi, formatRand } from './calculations'
import { leadSchema, reportSchema, trackingRow } from './submissions'

function publicClient() {
  const url = process.env['SUPABASE_URL']!
  const key = process.env['SUPABASE_PUBLISHABLE_KEY']!
  return createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization'); headers.set('apikey', key); return fetch(input, { ...init, headers }) } } })
}
async function webhook(url: string | undefined, body: unknown) {
  if (!url) return
  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(10000) })
  if (!response.ok) { console.error('SightFlow handoff failed', response.status); throw new Error('Handoff failed') }
}
async function email(to: string, subject: string, text: string, id: string) {
  const key = process.env['RESEND_API_KEY']
  if (!key) return false
  const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'Idempotency-Key': id }, body: JSON.stringify({ from: 'SightFlow alerts <alerts@sightflow.co.za>', to: [to], subject, text }), signal: AbortSignal.timeout(10000) })
  if (!response.ok) { console.error('SightFlow email failed', response.status); return false }
  return true
}
export async function handleSubmission(request: Request, kind: 'lead' | 'report') {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: 'Please send this form from the SightFlow website.' }, { status: 403 })
  if (Number(request.headers.get('content-length') ?? 0) > 100000) return Response.json({ error: 'Request too large.' }, { status: 413 })
  let raw: unknown
  try { const text = await request.text(); if (text.length > 100000) return Response.json({ error: 'Request too large.' }, { status: 413 }); raw = JSON.parse(text) } catch { return Response.json({ error: 'Please check your details.' }, { status: 400 }) }
  const id = crypto.randomUUID()
  try {
    if (kind === 'lead') {
      const parsed = leadSchema.safeParse(raw)
      if (!parsed.success) return Response.json({ error: 'Please complete the required fields with valid details.' }, { status: 400 })
      const data = parsed.data
      const { error } = await publicClient().from('leads').insert({ id, name: data.name, practice: data.practice, town: data.town, phone: data.phone, email: data.email, branches: data.branches, patients_per_month: data.patientsPerMonth, slot: data.slot ?? null, ...trackingRow(data) })
      if (error) throw new Error('Unable to save enquiry')
      if (!data.trap) {
        const text = `New SightFlow demo request\nName: ${data.name}\nPractice: ${data.practice}\nTown: ${data.town}\nBranches: ${data.branches}\nPatients/month: ${data.patientsPerMonth}\nWhatsApp: ${data.phone}\nEmail: ${data.email}\nSource: ${data.sourcePage ?? 'unknown'}\nSlot: ${data.slot ?? 'not selected'}`
        await Promise.allSettled([
          notifyOwner({ subject: 'New SightFlow demo request', text, replyTo: data.email }, { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `lead-${id}` }),
          webhook(process.env['GHL_WEBHOOK_URL'], { ...data, supabaseStored: true }),
          webhook(process.env['NEXUS_ALERT_WHATSAPP_WEBHOOK_URL'], { text, lead: data }),
          process.env['NEXUS_ALERT_EMAIL'] ? email(process.env['NEXUS_ALERT_EMAIL'], 'New SightFlow demo lead', text, `alert-${id}`) : Promise.resolve(),
        ])
      }
      return Response.json({ ok: true })
    }
    const parsed = reportSchema.safeParse(raw)
    if (!parsed.success) return Response.json({ error: 'An email address and valid calculator inputs are required.' }, { status: 400 })
    const data = parsed.data
    const result = calculateRoi(data.inputs)
    const { error } = await publicClient().from('roi_reports').insert({ id, email: data.email, name: data.name ?? null, inputs: data.inputs, result, ...trackingRow(data) })
    if (error) throw new Error('Unable to save report')
    const text = `Your SightFlow ROI estimate\n\nEstimated yearly value: ${formatRand(result.total)}\nHours saved per year: ${result.hoursSaved}\n\nFewer no-shows: ${formatRand(result.noShows)}\nReturning patients: ${formatRand(result.returning)}\nCollected balances: ${formatRand(result.collections)}\nReputation lift: ${formatRand(result.reputation)}\nFront desk time: ${formatRand(result.staff)}\n\nInputs used: ${JSON.stringify(data.inputs)}\n\nEvery figure is an estimate, not a guarantee.`
    const sent = await email(data.email, 'Your SightFlow ROI estimate', text, `roi-${id}`)
    if (!sent) return Response.json({ error: 'Your request was saved, but report email delivery is not available yet.' }, { status: 503 })
    return Response.json({ ok: true })
  } catch (error) { console.error('SightFlow submission failed', error instanceof Error ? error.message : 'Unknown error'); return Response.json({ error: 'We could not save your request right now. Please try again.' }, { status: 502 }) }
}
