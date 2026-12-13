import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)
const whole = (value: number) => String(Math.round(value))

type NumberProps = { value: number; format?: (value: number) => string }

/** Counts up from zero the first time it scrolls into view, then follows the live value. Screen readers only get the final figure. */
export function CountUp({ value, format = whole }: NumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()
      if (prefersReducedMotion()) { setProgress(1); return }
      const began = performance.now()
      const tick = (now: number) => {
        const t = Math.min(Math.max(now - began, 0) / 1500, 1)
        setProgress(easeOutQuart(t))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    observer.observe(node)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [])
  return (
    <span ref={ref} className="count-up">
      <span className="count-up__size" aria-hidden="true">{format(value)}</span>
      <span aria-hidden="true">{format(value * progress)}</span>
      <span className="sr-only">{format(value)}</span>
    </span>
  )
}

/** Moves from the figure on screen to the next one whenever `value` changes. Safe to interrupt. */
export function RollingNumber({ value, format = whole }: NumberProps) {
  const [shown, setShown] = useState(value)
  const current = useRef(value)
  useEffect(() => {
    const from = current.current
    if (from === value) return
    const show = (next: number) => { current.current = next; setShown(next) }
    if (prefersReducedMotion()) { show(value); return }
    let frame = 0
    const began = performance.now()
    const tick = (now: number) => {
      const t = Math.min(Math.max(now - began, 0) / 800, 1)
      show(from + (value - from) * easeOutQuart(t))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])
  return <><span aria-hidden="true">{format(shown)}</span><span className="sr-only">{format(value)}</span></>
}
