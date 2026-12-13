import type { RoiInputs, RoiResult } from './calculations'

export type TrackingFields = {
  sourcePage: string
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmTerm?: string
  utmContent?: string
}

export type LeadPayload = TrackingFields & {
  trap?: string
  name: string
  practice: string
  town: string
  branches: number
  patientsPerMonth: number
  phone: string
  email: string
  slot?: string | undefined
}

export type RoiReportPayload = TrackingFields & {
  email: string
  name?: string
  inputs: RoiInputs
  result: RoiResult
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data?.error || 'Something went wrong. Please try again.')
  return data as T
}

export function submitLead(payload: LeadPayload) {
  return postJson<{ ok: boolean }>('/api/leads', payload)
}

export function submitRoiReport(payload: RoiReportPayload) {
  return postJson<{ ok: boolean }>('/api/roi-report', payload)
}
