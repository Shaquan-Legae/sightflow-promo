import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Bubble, DayRow, Status, type StatusKind } from './Practice'

const STATUSES: StatusKind[] = ['pending', 'confirmed', 'checked-in']

function BookingCard({ status }: { status: ReactNode }) {
  return <div className="booking-card"><DayRow time="14:00" name="Sipho Khumalo" note="Children’s eye test" status={status} /></div>
}

/** Each view leaves a gap for the booking. `card` fills it on phones; on desktop the one card travels between the gaps. */
const VIEWS: { title: string; render: (card: ReactNode) => ReactNode }[] = [
  {
    title: 'WhatsApp',
    render: (card) => <div className="thread">
      <Bubble from="patient" time="19:42">Hi, do you have an eye test open on Friday? It’s for my son.</Bubble>
      <Bubble from="practice" time="19:42">Yes. On Friday we have 09:30 or 14:00 with Dr Naidoo. Which suits you?</Bubble>
      <Bubble from="patient" time="19:43">14:00 please</Bubble>
      <Bubble from="practice" time="19:43">Booked. We will remind you the day before and an hour before.</Bubble>
      {card}
    </div>,
  },
  {
    title: 'Your calendar, Friday',
    render: (card) => <div className="hours">
      <DayRow time="13:00" name="Pieter Nel" note="Contact lens fitting" status={<Status kind="confirmed" />} />
      {card}
      <DayRow time="15:00" name="Ayanda Cele" note="Eye test" status={<Status kind="pending" />} />
      <div className="hours__open"><time>16:00</time><span>Open</span></div>
      <div className="hours__open"><time>17:00</time><span>Open</span></div>
    </div>,
  },
  {
    title: 'Front desk, Friday at 13:56',
    render: (card) => <div className="desk">
      <p>Here now</p>
      {card}
      <p>Still to come</p>
      <DayRow time="15:00" name="Ayanda Cele" note="Eye test" status={<Status kind="confirmed" />} />
      <DayRow name="Naledi Sithole" note="Coming for her glasses" status={<Status kind="pending" />} />
      <p>Seen</p>
      <DayRow time="13:00" name="Pieter Nel" note="Contact lens fitting" status={<Status kind="completed" />} />
    </div>,
  },
]

const STEPS = [
  { title: 'It starts with a message at 19:42', copy: 'Nomsa wants an eye test for her son on Friday. The practice is closed, so SightFlow answers with the times that are still open.' },
  { title: 'It lands in your calendar', copy: 'The booking goes in with the right service and optometrist. The day before, Nomsa gets a reminder and confirms from the message.' },
  { title: 'It reaches the front desk', copy: 'On Friday your team sees who has arrived, who is next and who is coming for glasses. If a chat needs a person, anyone can take it over.' },
]

export function BookingStory() {
  const [active, setActive] = useState(0)
  const [top, setTop] = useState<number>()
  const steps = useRef<HTMLOListElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = [...(steps.current?.children ?? [])]
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(items.indexOf(entry.target)) }), { rootMargin: '-50% 0px -50% 0px' })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const node = stage.current
    if (!node) return
    const place = () => setTop(node.querySelector<HTMLElement>(`[data-view="${active}"] .booking-gap`)?.offsetTop)
    const observer = new ResizeObserver(place)
    observer.observe(node)
    place()
    return () => observer.disconnect()
  }, [active])

  return (
    <div className="story">
      <ol className="story__steps" ref={steps}>
        {STEPS.map((step, index) => (
          <li key={step.title} data-on={active === index}>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
            <div className="story__inline">
              <p className="view__title">{VIEWS[index]?.title}</p>
              {VIEWS[index]?.render(<BookingCard status={<Status kind={STATUSES[index] ?? "pending"} />} />)}
            </div>
          </li>
        ))}
      </ol>
      <div className="story__stage" ref={stage}>
        {VIEWS.map((view, index) => (
          <div className="view" key={view.title} data-view={index} data-on={active === index} aria-hidden={active !== index}>
            <p className="view__title">{view.title}</p>
            {view.render(<div className="booking-gap" />)}
          </div>
        ))}
        <div className="story__traveller" style={{ transform: `translateY(${top ?? 0}px)`, visibility: top === undefined ? 'hidden' : undefined }}>
          <BookingCard status={<span className="swap">{STATUSES.map((kind, index) => <span className="swap__side" key={kind} data-on={active === index}><Status kind={kind} /></span>)}</span>} />
        </div>
      </div>
    </div>
  )
}
