import { media } from './lib/media'
const env = import.meta.env as Record<string, string | undefined>

export const CONFIG = {
  site: {
    name: 'SightFlow',
    company: 'Nexus Solution',
    url: env["VITE_SITE_URL"] || 'https://sightflow.co.za',
    fallbackUrl: 'https://getsightflow.co.za',
    phone: env["VITE_BUSINESS_PHONE_NUMBER"] || '',
    demoWhatsApp: env["VITE_DEMO_WHATSAPP_NUMBER"] || '',
    calendarEmbedUrl: env["VITE_GHL_CALENDAR_EMBED_URL"] || 'https://api.leadconnectorhq.com/widget/booking/PLACEHOLDER',
    // To swap the video, replace the file in public/video or set the env value to an MP4, YouTube or Vimeo link.
    promotionalVideoUrl: env["VITE_PROMOTIONAL_VIDEO_URL"] || media['promo.mp4']!,
    promotionalVideoLength: env["VITE_PROMOTIONAL_VIDEO_URL"] ? '' : '4:31',
    demoMinutes: 15,
  },
  pricing: {
    singleBranch: 2500,
    extraBranch: 1800,
    groupLabel: 'Contact us',
    setupFee: 5000,
    currency: 'R',
    vatNote: 'All prices exclude VAT.',
    term: 'Month to month. Cancel with 30 days notice.',
  },
  legal: {
    registrationNumber: env["VITE_COMPANY_REGISTRATION_NUMBER"] || '[Company registration number]',
    address: env["VITE_COMPANY_ADDRESS"] || '[Registered address]',
    informationOfficer: env["VITE_INFORMATION_OFFICER"] || '[Information officer name]',
    email: env["VITE_LEGAL_CONTACT_EMAIL"] || 'privacy@nexussolution.co.za',
  },
  analytics: {
    ga4: env["VITE_GA4_MEASUREMENT_ID"] || '',
    metaPixel: env["VITE_META_PIXEL_ID"] || '',
  },
  navigation: [
    { label: 'How it works', href: '/how-it-works' },
    { label: 'ROI Calculator', href: '/roi' },
    { label: 'Pricing', href: '/pricing' },
  ],
} as const

export const hasDemoWhatsApp = CONFIG.site.demoWhatsApp.replace(/\D/g, '').length > 0
export const hasBusinessPhone = CONFIG.site.phone.replace(/\D/g, '').length > 0
export const hasCalendar = !CONFIG.site.calendarEmbedUrl.includes('PLACEHOLDER')

export function waLink(number: string, message = 'Hi SightFlow, I would like to learn more.') {
  const digits = number.replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export function phoneLink(number: string) {
  return `tel:${number.replace(/\s/g, '')}`
}

export const seo = {
  home: { title: 'Sightflow | Home', description: 'SightFlow helps South African optometry practices reduce no-shows, bring patients back and get glasses collected through WhatsApp.' },
  how: { title: 'Sightflow | How it works', description: 'See how SightFlow books appointments, sends reminders, brings patients back and keeps your front desk in control.' },
  roi: { title: 'Sightflow | ROI Calculator', description: 'Put in your practice numbers and see the estimated yearly value SightFlow could help recover.' },
  pricing: { title: 'Sightflow | Pricing', description: 'Straightforward monthly pricing for independent optometry practices and multi-branch groups.' },
  demo: { title: 'Sightflow | Book a demo', description: `Book a ${CONFIG.site.demoMinutes}-minute demo and see how SightFlow could work for your optometry practice.` },
}
