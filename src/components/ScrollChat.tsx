import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/** Where one line of a playing conversation is. `undefined` means the chat isn't playing: the line simply shows. */
export type ChatLive = 'hidden' | 'typing' | 'writing' | 'shown' | undefined

/** SightFlow types for this long before every reply, so the chat reads as live. */
const TYPING_MS = 2000
/** A patient's opening message pops in after this short pause. */
const POP_MS = 400
/** The patient reads SightFlow's reply for this long before their answer starts. */
const READ_MS = 700

/**
 * Plays a conversation as the visitor scrolls. Each line is released when it scrolls into view and the lines arrive one
 * at a time, in order, however fast the visitor scrolls; SightFlow types before every reply. Hidden lines keep their
 * space, so nothing below them moves. Before hydration and with reduced motion every line is simply there.
 *
 *   const chat = useScrollChat(['patient', 'practice'])
 *   <Bubble from="patient" {...chat(0)}>…</Bubble>
 */
export function useScrollChat(speakers: readonly ('patient' | 'practice')[]) {
  const nodes = useRef<(HTMLElement | null)[]>([])
  const [live, setLive] = useState(false)
  const [reached, setReached] = useState(0)
  const [shown, setShown] = useState(0)
  const [typing, setTyping] = useState(false)
  const [writing, setWriting] = useState(false)

  useEffect(() => {
    if (!prefersReducedMotion()) setLive(true)
  }, [])

  // The live bubbles carry the refs, so lines are watched once the chat is playing.
  useEffect(() => {
    if (!live) return
    const items = nodes.current
    // A line counts as reached as soon as it scrolls onto the screen (its genie then follows the scroll), or is already above it
    // (a reload part-way down the page). Lines never un-send when scrolling back up.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue
        const index = items.indexOf(entry.target as HTMLElement)
        setReached((current) => Math.max(current, index + 1))
      }
    }, { rootMargin: '0px 0px -5% 0px' })
    items.forEach((node) => node && observer.observe(node))
    return () => observer.disconnect()
  }, [live])

  const pending = live && shown < reached
  const practiceNext = speakers[shown] === 'practice'
  // A patient line that answers SightFlow is typed out in its bubble; the bubble says when it's done (onWritten).
  const answerNext = !practiceNext && speakers[shown - 1] === 'practice'

  useEffect(() => {
    if (!pending) return
    if (answerNext) {
      const timer = window.setTimeout(() => setWriting(true), READ_MS)
      return () => window.clearTimeout(timer)
    }
    setTyping(practiceNext)
    const timer = window.setTimeout(() => { setTyping(false); setShown((count) => count + 1) }, practiceNext ? TYPING_MS : POP_MS)
    return () => window.clearTimeout(timer)
  }, [shown, pending, practiceNext, answerNext])

  const written = () => { setWriting(false); setShown((count) => count + 1) }

  return (index: number): { ref: (node: HTMLElement | null) => void; live: ChatLive; onWritten: () => void } => ({
    ref: (node) => { nodes.current[index] = node },
    live: !live ? undefined : index < shown ? 'shown' : index !== shown ? 'hidden' : typing ? 'typing' : writing ? 'writing' : 'hidden',
    onWritten: written,
  })
}
