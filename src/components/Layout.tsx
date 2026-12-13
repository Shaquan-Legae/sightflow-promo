import { MessageCircle } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { useLocation } from '@tanstack/react-router'
import { CONFIG, hasBusinessPhone, waLink } from '../config'
import { track } from '../lib/analytics'
import { ConsentBanner } from './ConsentBanner'
import { Footer } from './Footer'
import { GenieScroll } from './GenieScroll'
import { Header } from './Header'

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }) }, [pathname])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}>{children}</main>
    <Footer />
    {hasBusinessPhone && <a className="floating-wa button button--primary" href={waLink(CONFIG.site.phone)} onClick={() => track('whatsapp_click', { placement: 'floating' })}><MessageCircle size={20} strokeWidth={1.75} aria-hidden="true" />Chat on WhatsApp</a>}
    <ConsentBanner />
    <GenieScroll />
  </>
}
