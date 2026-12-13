import type { TrackingFields } from './api'

export function getTrackingFields(sourcePage: string): TrackingFields {
  const params = new URLSearchParams(window.location.search)
  return {
    sourcePage,
    ...(params.get('utm_source') ? { utmSource: params.get('utm_source')! } : {}),
    ...(params.get('utm_medium') ? { utmMedium: params.get('utm_medium')! } : {}),
    ...(params.get('utm_campaign') ? { utmCampaign: params.get('utm_campaign')! } : {}),
    ...(params.get('utm_term') ? { utmTerm: params.get('utm_term')! } : {}),
    ...(params.get('utm_content') ? { utmContent: params.get('utm_content')! } : {}),
  }
}
