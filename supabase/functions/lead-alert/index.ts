import { serve } from 'https://deno.land/std@0.224.0/http/server.ts'

serve(async (request) => {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 })
  const lead = await request.json()
  const resendKey = Deno.env.get('RESEND_API_KEY')
  const alertEmail = Deno.env.get('NEXUS_ALERT_EMAIL')
  const whatsappWebhook = Deno.env.get('NEXUS_ALERT_WHATSAPP_WEBHOOK_URL')
  const message = `New SightFlow lead: ${lead.name} at ${lead.practice}, ${lead.town}. WhatsApp: ${lead.phone}. Email: ${lead.email}.`
  const jobs: Promise<Response>[] = []
  if (resendKey && alertEmail) jobs.push(fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: 'SightFlow alerts <alerts@sightflow.co.za>', to: [alertEmail], subject: 'New SightFlow demo lead', text: message }) }))
  if (whatsappWebhook) jobs.push(fetch(whatsappWebhook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: message, lead }) }))
  await Promise.allSettled(jobs)
  return Response.json({ ok: true })
})
