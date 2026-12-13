import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { CONFIG } from '../config'
import { track } from '../lib/analytics'
import { Brand } from './Brand'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  return (
    <header className="site-header" data-raised={scrolled || open}>
      <div className="container">
        <Brand />
        <nav id="site-nav" data-open={open} aria-label="Primary navigation">
          {CONFIG.navigation.map((item) => <Link activeProps={{ "aria-current": "page" }} key={item.href} to={item.href}>{item.label}</Link>)}
          <Link className="button button--primary button--small" to="/book-demo" onClick={() => { setOpen(false); track('book_demo_click', { placement: 'header' }) }}>Book a demo</Link>
        </nav>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? <X size={24} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={24} strokeWidth={1.75} aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
