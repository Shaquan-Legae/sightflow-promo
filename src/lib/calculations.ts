export type RoiInputs = {
  patientsPerMonth: number
  averageVisitValue: number
  currentNoShowRate: number
  yearlyTurnover: number
  averageOutstandingBalance: number
  staffCostPerHour: number
}

export type RoiResult = {
  noShows: number
  returning: number
  reputation: number
  collections: number
  staff: number
  total: number
  hoursSaved: number
  cappedNoShowUplift: number
}

/** The typical practice used across the site. These match the figures in the promotional video. */
export const typicalRoiInputs: RoiInputs = {
  patientsPerMonth: 300,
  averageVisitValue: 700,
  currentNoShowRate: 6,
  yearlyTurnover: 3_000_000,
  averageOutstandingBalance: 1_750,
  staffCostPerHour: 90,
}

export function calculateRoi(inputs: RoiInputs): RoiResult {
  const P = Math.max(0, inputs.patientsPerMonth)
  const V = Math.max(0, inputs.averageVisitValue)
  const T = Math.max(0, inputs.yearlyTurnover)
  const B = Math.max(0, inputs.averageOutstandingBalance)
  const H = Math.max(0, inputs.staffCostPerHour)
  const currentRate = Math.max(0, inputs.currentNoShowRate) / 100
  const cappedNoShowUplift = Math.min(0.05, currentRate)

  const noShows = cappedNoShowUplift * P * V * 12
  const returning = 0.05 * 12 * P * V + (1 / 3) * (0.05 * 12 * P) * 3500
  const reputation = 0.01 * T
  const collections = 3 * B * 12
  const staff = 2 * 22 * 12 * H
  const hoursSaved = 2 * 22 * 12

  return {
    noShows,
    returning,
    reputation,
    collections,
    staff,
    total: noShows + returning + reputation + collections + staff,
    hoursSaved,
    cappedNoShowUplift,
  }
}

/** The five parts of the estimate, biggest first, each with its working in plain words. */
export function roiLines(inputs: RoiInputs, result: RoiResult = calculateRoi(inputs)) {
  return [
    { key: 'returning', label: 'Patients who come back', value: result.returning, working: `${formatCount(0.05 * 12 * inputs.patientsPerMonth)} more visits a year, one in three buying glasses` },
    { key: 'noShows', label: 'Fewer no-shows', value: result.noShows, working: `${formatCount(result.cappedNoShowUplift * inputs.patientsPerMonth)} more kept visits a month at ${formatRand(inputs.averageVisitValue)}` },
    { key: 'collections', label: 'Glasses collected and paid', value: result.collections, working: `3 pairs a month with ${formatRand(inputs.averageOutstandingBalance)} owing` },
    { key: 'staff', label: 'Front desk time', value: result.staff, working: `${result.hoursSaved} hours a year at ${formatRand(inputs.staffCostPerHour)} an hour` },
    { key: 'reputation', label: 'New patients from reviews', value: result.reputation, working: `1% on ${formatRand(inputs.yearlyTurnover)} yearly turnover` },
  ].sort((a, b) => b.value - a.value)
}

function formatCount(value: number) {
  return (Math.round(value * 10) / 10).toLocaleString('en-US')
}

export function formatRand(value: number, compact = false) {
  if (!Number.isFinite(value)) return 'R0'
  if (compact && Math.abs(value) >= 1_000_000) return `R${(value / 1_000_000).toFixed(1)}m`
  if (compact && Math.abs(value) >= 1_000) return `R${Math.round(value / 1_000)}k`
  return `R${Math.round(value).toLocaleString('en-US')}`
}

export function formatPercent(value: number) {
  return `${(value * 100).toFixed(value * 100 % 1 === 0 ? 0 : 1)}%`
}
