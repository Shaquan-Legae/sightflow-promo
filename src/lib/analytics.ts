import { CONFIG } from '../config'
import { canTrack, readChoice } from './consent'

type Queue = (...args: unknown[]) => void
type Pixel = Queue & { callMethod?: Queue; queue: unknown[]; push: Queue; loaded: boolean; version: string }

type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: Queue
  fbq?: Pixel
  _fbq?: Pixel
  _sightflowAnalyticsLoaded?: boolean
}

function analyticsWindow() {
  return window as AnalyticsWindow
}

function loadScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

/** Runs only after the visitor accepts analytics. Both stubs follow the vendors' own snippets: the tags read `arguments` objects, not arrays. */
export async function enableAnalytics() {
  if (!(await canTrack("analytics"))) return
  const w = analyticsWindow()
  if (w._sightflowAnalyticsLoaded) return
  w._sightflowAnalyticsLoaded = true

  if (CONFIG.analytics.ga4) {
    const dataLayer = (w.dataLayer ||= [])
    w.gtag = function () { dataLayer.push(arguments) }
    w.gtag('js', new Date())
    w.gtag('config', CONFIG.analytics.ga4)
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${CONFIG.analytics.ga4}`)
  }

  if (CONFIG.analytics.metaPixel && await canTrack("advertising") && !w.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args)
      else fbq.queue.push(args)
    } as Pixel
    fbq.push = fbq
    fbq.loaded = true
    fbq.version = '2.0'
    fbq.queue = []
    w.fbq = fbq
    w._fbq ||= fbq
    loadScript('https://connect.facebook.net/en_US/fbevents.js')
    fbq('init', CONFIG.analytics.metaPixel)
    fbq('track', 'PageView')
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  const w = analyticsWindow()
  if (!w._sightflowAnalyticsLoaded) return
  if (readChoice("analytics") === "granted") w.gtag?.('event', event, params)
  if (readChoice("advertising") === "granted") w.fbq?.('trackCustom', event, params)
}
