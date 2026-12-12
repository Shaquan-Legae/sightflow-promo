import { Glasses } from 'lucide-react'
import type { ReactNode } from 'react'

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
export function DayRow({ time, name, note, status }: { time?: string; name: ReactNode; note: ReactNode; status: ReactNode }) {
  return (
    <div className="day-row">
      {time ? <time>{time}</time> : <Glasses size={20} strokeWidth={1.5} role="img" aria-label="Glasses to collect" />}
      <p><strong>{name}</strong><span>{note}</span></p>
      {status}
    </div>
  )
}

export function Bubble({ from, time, children }: { from: 'patient' | 'practice'; time?: string; children: ReactNode }) {
  return (
    <p className={`bubble bubble--${from}`}>
      <span className="sr-only">{from === 'patient' ? 'Patient: ' : 'SightFlow: '}</span>
      {children}
      {time && <time>{time}</time>}
    </p>
  )
}
