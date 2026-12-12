import type { TrackingFields } from './api'

export function getTrackingFields(sourcePage: string): TrackingFields {
  const params = new URLSearchParams(window.location.search)
  return {
    sourcePage,
    utmSource: params.get('utm_source') || undefined,
    utmMedium: params.get('utm_medium') || undefined,
    utmCampaign: params.get('utm_campaign') || undefined,
    utmTerm: params.get('utm_term') || undefined,
    utmContent: params.get('utm_content') || undefined,
  }
}
