import { Glasses } from 'lucide-react'
import type { ReactNode, Ref } from 'react'
import { LiveBubble } from './LiveBubble'
import type { ChatLive } from './ScrollChat'

const STATUS = {
  confirmed: 'Confirmed',
  pending: 'Pending',
  'no-show': 'No show',
  'checked-in': 'Checked in',
  completed: 'Completed',
  overdue: 'Overdue',
} as const

export type StatusKind = keyof typeof STATUS

/** Only the background rectangle changes colour. The wording always stays --status-foreground. */
export function Status({ kind }: { kind: StatusKind }) {
  return <span className={`status status--${kind}`}>{STATUS[kind]}</span>
}

/** One line in the practice day. Leave `time` out for a glasses collection. */
export function DayRow({ time, name, note, status }: { time?: string | undefined; name: ReactNode; note: ReactNode; status: ReactNode }) {
  return (
    <div className="day-row">
      {time ? <time>{time}</time> : <Glasses size={20} strokeWidth={1.5} role="img" aria-label="Glasses to collect" />}
      <p><strong>{name}</strong><span>{note}</span></p>
      {status}
    </div>
  )
}

/** `live` and `ref` come from useScrollChat when the conversation plays as the visitor scrolls. */
export function Bubble({ from, time, children, live, ref, onWritten }: { from: 'patient' | 'practice'; time?: string | undefined; children: ReactNode; live?: ChatLive; ref?: Ref<HTMLDivElement> | undefined; onWritten?: (() => void) | undefined }) {
  const content = <>
    <span className="sr-only">{from === 'patient' ? 'Patient: ' : 'SightFlow: '}</span>
    {children}
    {time && <time>{time}</time>}
  </>
  if (live) return <LiveBubble from={from} live={live} ref={ref} className={`bubble bubble--${from}`} text={typeof children === 'string' ? children : undefined} time={time} onWritten={onWritten}>{content}</LiveBubble>
  return <p className={`bubble bubble--${from}`}>{content}</p>
}
