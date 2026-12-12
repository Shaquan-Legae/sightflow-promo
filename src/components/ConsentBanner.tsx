import { useEffect, useState } from 'react'
import { enableAnalytics } from '../lib/analytics'

const STORAGE_KEY = 'sightflow-analytics-consent'

export function ConsentBanner() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const value = window.localStorage.getItem(STORAGE_KEY)
    if (value === 'accepted') enableAnalytics()
    else if (!value) setVisible(true)
  }, [])
  if (!visible) return null
  const choose = (value: 'accepted' | 'declined') => {
    window.localStorage.setItem(STORAGE_KEY, value)
    if (value === 'accepted') enableAnalytics()
    setVisible(false)
  }
  return (
    <aside className="consent" aria-label="Cookie preferences">
      <p>May we use analytics cookies to see which pages are useful? Nothing loads until you choose.</p>
      <div>
        <button className="button button--outline button--small" type="button" onClick={() => choose('declined')}>Decline</button>
        <button className="button button--primary button--small" type="button" onClick={() => choose('accepted')}>Accept</button>
      </div>
    </aside>
  )
}
