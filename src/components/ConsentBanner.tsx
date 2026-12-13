import { useEffect, useState } from 'react'
import { enableAnalytics } from '../lib/analytics'
import { CONFIG } from '../config'
import { canTrack, needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from '../lib/consent'

export function ConsentBanner() {
  const [visible, setVisible] = useState(false)
  const [settings, setSettings] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [advertising, setAdvertising] = useState(false)
  const purposes: Purpose[] = CONFIG.analytics.metaPixel ? ['analytics', 'advertising'] : ['analytics']
  useEffect(() => {
    const refresh = () => { void needsAnswer(purposes).then(setVisible); void canTrack('analytics').then((yes) => { if (yes) enableAnalytics() }) }
    const open = () => { setAnalytics(readChoice('analytics') === 'granted'); setAdvertising(readChoice('advertising') === 'granted'); setSettings(true); setVisible(true) }
    refresh()
    window.addEventListener('sightflow-cookie-settings', open)
    const unsubscribe = onConsentChange(refresh)
    return () => { unsubscribe(); window.removeEventListener('sightflow-cookie-settings', open) }
  }, [])
  if (!visible) return null
  const choose = (granted: boolean) => { saveChoices(Object.fromEntries(purposes.map((purpose) => [purpose, granted ? 'granted' : 'denied']))); setVisible(false); setSettings(false) }
  return <aside className="consent" aria-label="Cookie preferences">
    <p>May we use analytics cookies to see which pages are useful? This helps us improve the site.</p>
    {settings && <fieldset><legend>Cookie settings</legend><p>Necessary: always on</p><label><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /> Analytics, provided by Lovable{CONFIG.analytics.ga4 ? ' and Google' : ''}</label>{purposes.includes('advertising') && <label><input type="checkbox" checked={advertising} onChange={(e) => setAdvertising(e.target.checked)} /> Advertising, provided by Meta</label>}<button className="button button--outline button--small" onClick={() => { saveChoices({ analytics: analytics ? 'granted' : 'denied', ...(purposes.includes('advertising') ? { advertising: advertising ? 'granted' as const : 'denied' as const } : {}) }); setVisible(false); setSettings(false) }}>Save preferences</button></fieldset>}
    <div><button className="button button--outline button--small" onClick={() => choose(false)}>Reject all</button><button className="button button--outline button--small" onClick={() => choose(true)}>Accept all</button></div>
    {!settings && <button className="button button--text button--small" onClick={() => setSettings(true)}>Cookie settings</button>}
  </aside>
}
