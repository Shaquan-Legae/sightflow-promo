import { AnimatePresence, animate, motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import type { ChatLive } from './ScrollChat'

/** A patient answering SightFlow types their words into the bubble once it has landed, this long a letter. */
const WRITE_DELAY_S = 0.35
const WRITE_CHAR_S = 0.055

/**
 * Genie on scroll: the bubble streams out of its tail as a thin funnel, its height leading and its width following.
 * Scrolling drives it (back and forth) between these two points of the slot crossing the screen; a line that hasn't
 * been sent yet stays in its tail however far the visitor scrolls, and a line sent while it is already in place plays
 * the same genie over GENIE_S.
 */
const GENIE_SCROLL = ['start 95%', 'start 55%'] as const
const GENIE_S = 0.7
const EASE_OUT = [0.22, 1, 0.36, 1] as const

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
/** Progress of one part of the genie, between two points of the whole, eased out. */
const stage = (p: number, from: number, to: number) => 1 - (1 - clamp01((p - from) / (to - from))) ** 3

/**
 * One line of a conversation playing on scroll (useScrollChat). The slot keeps the bubble's space from the start, so
 * nothing below moves; SightFlow's typing dots sit in the slot until its reply genies out of its tail.
 */
export function LiveBubble({ from, live, ref, className, text, time, onWritten, children }: { from: 'patient' | 'practice'; live: Exclude<ChatLive, undefined>; ref?: Ref<HTMLDivElement> | undefined; className: string; text?: string | undefined; time?: string | undefined; onWritten?: (() => void) | undefined; children: ReactNode }) {
  const [count, setCount] = useState(0)
  const writing = live === 'writing'
  const sent = live === 'shown' || writing

  const slot = useRef<HTMLDivElement | null>(null)
  const setSlot = (node: HTMLDivElement | null) => {
    slot.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }
  const { scrollYProgress } = useScroll({ target: slot, offset: [...GENIE_SCROLL] })
  const gate = useMotionValue(0)
  useEffect(() => {
    if (!sent) { gate.set(0); return }
    const controls = animate(gate, 1, { duration: GENIE_S, ease: 'linear' })
    return () => controls.stop()
  }, [sent, gate])
  const progress = useTransform(() => Math.min(gate.get(), scrollYProgress.get()))
  const side = from === 'practice' ? 1 : -1
  const opacity = useTransform(progress, (p) => stage(p, 0, 0.3))
  const scaleY = useTransform(progress, (p) => 0.3 + 0.7 * stage(p, 0, 0.7))
  const y = useTransform(progress, (p) => 28 * (1 - stage(p, 0, 0.7)))
  const scaleX = useTransform(progress, (p) => 0.12 + 0.88 * stage(p, 0.12, 1))
  const skewX = useTransform(progress, (p) => 10 * side * (1 - stage(p, 0.12, 1)))
  const clipPath = useTransform(progress, (p) => {
    const top = stage(p, 0.05, 0.8)
    const bottom = stage(p, 0.2, 1)
    return from === 'practice'
      ? `polygon(0% 0%, ${30 + 70 * top}% 0%, ${8 + 92 * bottom}% 100%, 0% 100%)`
      : `polygon(${70 - 70 * top}% 0%, 100% 0%, 100% 100%, ${92 - 92 * bottom}% 100%)`
  })

  // The patient's words type out letter by letter (Framer Motion drives the count); without plain text there is nothing to type.
  useEffect(() => {
    if (!writing) return
    if (!text) { onWritten?.(); return }
    const controls = animate(0, text.length, {
      duration: text.length * WRITE_CHAR_S, delay: WRITE_DELAY_S, ease: 'linear',
      onUpdate: (value) => setCount(Math.round(value)),
      onComplete: () => onWritten?.(),
    })
    return () => controls.stop()
  }, [writing, text]) // eslint-disable-line react-hooks/exhaustive-deps -- onWritten changes every render; the run is keyed on the line

  return (
    <div className={`bubble-slot bubble-slot--${from}`} ref={setSlot}>
      <motion.p
        className={className}
        style={{ opacity, scaleX, scaleY, skewX, y, clipPath, originX: from === 'practice' ? 0 : 1, originY: 1 }}
        aria-hidden={live !== 'shown' || undefined}
      >
        {writing && text ? (
          // Zero reflow: the untyped rest stays in place but transparent, so the bubble holds its final size.
          <>
            {text.slice(0, count)}
            <motion.span className="bubble__caret" aria-hidden="true" animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }} />
            <span className="bubble__rest">{text.slice(count)}</span>
            {time && <time className="bubble__rest">{time}</time>}
          </>
        ) : children}
      </motion.p>
      <AnimatePresence>
        {live === 'typing' && (
          <motion.span
            className="bubble__typing"
            role="status"
            initial={{ opacity: 0, scale: 0.6, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
            style={{ originX: 0, originY: 1 }}
          >
            <span className="sr-only">SightFlow is typing</span>
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                aria-hidden="true"
                animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut', delay: dot * 0.16 }}
              />
            ))}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
