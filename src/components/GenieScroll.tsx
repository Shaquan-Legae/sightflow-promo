import { useLocation } from '@tanstack/react-router'
import { scroll } from 'motion'
import { useEffect } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/** Where page content lives: every section's container except the hero, which has its own opening. */
const ROOTS = 'main section:not(.hero) :is(.container, .steps__body)'
/** A block taller than this that holds a list streams in item by item instead of as one piece. */
const TALL_PX = 480
/** The genie runs while the block's top crosses the lower half of the screen, back and forth with the scroll. */
const OFFSET = ['start end', 'start 55%'] as const

/**
 * Genie on scroll: each block streams up out of a narrow funnel at its base, its height leading and its width
 * following. Individual `translate`/`scale` keep any hover transform the block already has, and the origin lives in
 * the keyframes so the server-rendered markup is never touched.
 */
const GENIE: Keyframe[] = ([
  { offset: 0, opacity: 0, translate: '0 90px', scale: '0.72 0.4', clipPath: 'polygon(6% 0%, 94% 0%, 60% 100%, 40% 100%)' },
  { offset: 0.5, opacity: 1, translate: '0 24px', scale: '0.94 0.86', clipPath: 'polygon(0% 0%, 100% 0%, 82% 100%, 18% 100%)', easing: 'ease-out' },
  { offset: 1, opacity: 1, translate: '0 0', scale: '1 1', clipPath: 'polygon(-20% -20%, 120% -20%, 120% 120%, -20% 120%)' },
] as Keyframe[]).map((frame) => ({ ...frame, transformOrigin: '50% 100%' }))

function blocks() {
  const found: HTMLElement[] = []
  const take = (el: HTMLElement) => {
    // The WhatsApp chat plays its own genie, bubble by bubble.
    if (el.matches('.thread, .bubble-slot')) return
    const list = el.matches('ul, ol') || (el.offsetHeight > TALL_PX && [...el.children].some((child) => child.matches('ul, ol')))
    if (list) for (const child of el.children) take(child as HTMLElement)
    else found.push(el)
  }
  for (const root of document.querySelectorAll<HTMLElement>(ROOTS)) {
    if (root.parentElement?.closest(ROOTS)) continue
    for (const child of root.children) take(child as HTMLElement)
  }
  return found
}

/** Content across the site genies in as it scrolls into view. Before hydration and with reduced motion it simply shows. */
export function GenieScroll() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (prefersReducedMotion()) return
    const stops: (() => void)[] = []
    const frame = requestAnimationFrame(() => {
      for (const el of blocks()) {
        const genie = el.animate(GENIE, { duration: 1000, fill: 'both' })
        genie.pause()
        const stop = scroll((progress: number) => { genie.currentTime = progress * 1000 }, { target: el, offset: [...OFFSET] })
        stops.push(() => { stop(); genie.cancel() })
      }
    })
    return () => { cancelAnimationFrame(frame); stops.forEach((stop) => stop()) }
  }, [pathname])

  return null
}
