import 'dotenv/config'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer as createViteServer } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const app = express()
app.use(express.json({ limit: '100kb' }))

const env = process.env
const siteFrom = 'SightFlow alerts <alerts@sightflow.co.za>'

type JsonRecord = Record<string, unknown>

function required(value: unknown) { return typeof value === 'string' && value.trim().length > 0 }
function tracking(body: JsonRecord) { return { source_page: body.sourcePage || null, utm_source: body.utmSource || null, utm_medium: body.utmMedium || null, utm_campaign: body.utmCampaign || null, utm_term: body.utmTerm || null, utm_content: body.utmContent || null } }

async function supabaseInsert(table: string, row: JsonRecord) {
  if (!required(env.SUPABASE_URL) || !required(env.SUPABASE_ANON_KEY)) {
    console.warn(`Not saved to ${table}: SUPABASE_URL and SUPABASE_ANON_KEY are not set.`)
    return { skipped: true }
  }
  const response = await fetch(`${env.SUPABASE_URL!.replace(/\/$/, '')}/rest/v1/${table}`, { method: 'POST', headers: { apikey: env.SUPABASE_ANON_KEY!, Authorization: `Bearer ${env.SUPABASE_ANON_KEY!}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(row) })
  if (!response.ok) throw new Error(`Supabase insert failed (${response.status}): ${(await response.text()).slice(0, 180)}`)
  return { skipped: false }
}

async function postWebhook(url: string | undefined, body: JsonRecord) {
  if (!required(url)) return
  const response = await fetch(url!, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  if (!response.ok) throw new Error(`Webhook failed (${response.status})`)
}

async function sendEmail(to: string | undefined, subject: string, text: string) {
  if (!required(env.RESEND_API_KEY) || !required(to)) return
  const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY!}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: siteFrom, to: [to], subject, text }) })
  if (!response.ok) throw new Error(`Resend failed (${response.status})`)
}

function leadSummary(body: JsonRecord) { return `New SightFlow lead\n\nName: ${body.name}\nPractice: ${body.practice}\nTown: ${body.town}\nBranches: ${body.branches}\nPatients/month: ${body.patientsPerMonth}\nWhatsApp: ${body.phone}\nEmail: ${body.email}\nSource: ${body.sourcePage || 'unknown'}\nSlot: ${body.slot || 'not selected'}` }

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'sightflow' }))

app.post('/api/leads', async (req, res) => {
  const body = req.body as JsonRecord
  const requiredFields = ['name', 'practice', 'town', 'phone', 'email']
  if (requiredFields.some((field) => !required(body[field]))) return res.status(400).json({ error: 'Please complete the required fields.' })
  const row = { name: body.name, practice: body.practice, town: body.town, branches: Number(body.branches || 1), patients_per_month: Number(body.patientsPerMonth || 0), phone: body.phone, email: body.email, slot: body.slot || null, ...tracking(body) }
  try {
    const stored = await supabaseInsert('leads', row)
    await Promise.allSettled([
      postWebhook(env.GHL_WEBHOOK_URL, { ...body, supabaseStored: !stored.skipped }),
      sendEmail(env.NEXUS_ALERT_EMAIL, 'New SightFlow demo lead', leadSummary(body)),
      postWebhook(env.NEXUS_ALERT_WHATSAPP_WEBHOOK_URL, { text: leadSummary(body), lead: body }),
    ])
    res.json({ ok: true, supabaseConfigured: !stored.skipped })
  } catch (error) { console.error(error); res.status(502).json({ error: 'We could not save the details right now. Please try again or contact us directly.' }) }
})

app.post('/api/roi-report', async (req, res) => {
  const body = req.body as JsonRecord
  if (!required(body.email) || !body.inputs || !body.result) return res.status(400).json({ error: 'An email address and calculator result are required.' })
  const row = { email: body.email, name: body.name || null, inputs: body.inputs, result: body.result, ...tracking(body) }
  try {
    const stored = await supabaseInsert('roi_reports', row)
    const result = body.result as JsonRecord
    const inputs = body.inputs as JsonRecord
    const report = `Your SightFlow ROI estimate\n\nEstimated yearly value: R${Math.round(Number(result.total || 0)).toLocaleString('en-US')}\nHours saved per year: ${result.hoursSaved}\n\nBreakdown\nFewer no-shows: R${Math.round(Number(result.noShows || 0)).toLocaleString('en-US')}\nReturning patients: R${Math.round(Number(result.returning || 0)).toLocaleString('en-US')}\nCollected balances: R${Math.round(Number(result.collections || 0)).toLocaleString('en-US')}\nReputation lift: R${Math.round(Number(result.reputation || 0)).toLocaleString('en-US')}\nFront desk time: R${Math.round(Number(result.staff || 0)).toLocaleString('en-US')}\n\nInputs used: ${JSON.stringify(inputs)}\n\nEvery figure is an estimate, not a guarantee.`
    await sendEmail(String(body.email), 'Your SightFlow ROI estimate', report)
    res.json({ ok: true, supabaseConfigured: !stored.skipped })
  } catch (error) { console.error(error); res.status(502).json({ error: 'We could not send the report right now. Please try again.' }) }
})

const isProduction = env.NODE_ENV === 'production'
if (isProduction) {
  app.use(express.static(path.join(root, 'dist')))
  app.use((_req, res) => res.sendFile(path.join(root, 'dist', 'index.html')))
} else {
  const vite = await createViteServer({ root, server: { middlewareMode: true }, appType: 'spa' })
  app.use(vite.middlewares)
}

const port = Number(env.PORT || 3000)
app.listen(port, '0.0.0.0', () => console.log(`SightFlow server listening on 0.0.0.0:${port}`))
