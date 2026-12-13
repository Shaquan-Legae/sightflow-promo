import { media } from '../lib/media'
import { Play } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { CONFIG, hasDemoWhatsApp, waLink } from '../config'
import { track } from '../lib/analytics'
import { formatRand, typicalRoiInputs } from '../lib/calculations'
import { prefersReducedMotion } from '../lib/motion'
import { RollingNumber } from './Numbers'
import { HeroLight } from './HeroLight'
import { Photo } from './Photo'
import { DayRow, Status, type StatusKind } from './Practice'
import { ButtonLink } from './Primitives'

type Lens = 1 | 2
type Entry = { name: string; note: string; status: StatusKind }

const { averageVisitValue: visit, averageOutstandingBalance: balance } = typicalRoiInputs

/** The same four lines of one morning, seen through each lens. A line without a time is a glasses collection. */
const MORNING: { time?: string | undefined; one: Entry; two: Entry }[] = [
  { time: '09:00', one: { name: 'Thabo Molefe', note: 'Eye test', status: 'completed' }, two: { name: 'Thabo Molefe', note: 'Eye test', status: 'completed' } },
  { time: '10:15', one: { name: 'Lerato Mokoena', note: 'Did not arrive', status: 'no-show' }, two: { name: 'Lerato Mokoena', note: 'Confirmed by WhatsApp', status: 'completed' } },
  { time: '11:00', one: { name: 'Johan Botha', note: 'Did not arrive', status: 'no-show' }, two: { name: 'Amahle Dlamini', note: 'Took Johan’s old slot', status: 'completed' } },
  { one: { name: 'Naledi Sithole', note: 'Glasses ready 19 days', status: 'overdue' }, two: { name: 'Naledi Sithole', note: `Collected, ${formatRand(balance)} paid`, status: 'completed' } },
]

const TAKINGS: Record<Lens, number> = { 1: visit, 2: visit * 3 + balance }
const CAPTION: Record<Lens, string> = { 1: 'A morning without SightFlow', 2: 'A morning with SightFlow' }

function Swap({ lens, one, two }: { lens: Lens; one: ReactNode; two: ReactNode }) {
  if (one === two) return <>{one}</>
  return (
    <span className="swap">
      <span className="swap__side" data-on={lens === 1} aria-hidden={lens !== 1}>{one}</span>
      <span className="swap__side" data-on={lens === 2} aria-hidden={lens !== 2}>{two}</span>
    </span>
  )
}

export function Hero({ onWatch }: { onWatch: () => void }) {
  const [lens, setLens] = useState<Lens>(1)
  const touched = useRef(false)
  const photo = useRef<HTMLDivElement>(null)

  // Lens 2 drops in once, when the patient's eyes are on screen, unless the visitor has already chosen.
  // It waits for the clinic light to finish rising, so the focus is the last and biggest change.
  // Watching the photo (not the panel) keeps it in view on phones, where the panel sits below the photo.
  useEffect(() => {
    const node = photo.current
    if (prefersReducedMotion()) { setLens(2); return }
    if (!node) return
    let timer = 0
    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer)
      if (!entry?.isIntersecting) return
      timer = window.setTimeout(() => { observer.disconnect(); if (!touched.current) setLens(2) }, 2400)
    }, { threshold: 0.5 })
    observer.observe(node)
    return () => { observer.disconnect(); window.clearTimeout(timer) }
  }, [])

  const choose = (next: Lens) => { touched.current = true; setLens(next) }

  return (
    <section className="hero" data-lens={lens}>
      <HeroLight />
      <div className="hero__copy">
        <h1>Fill the empty chairs in your optometry practice</h1>
        <p className="lead">SightFlow answers your patients on WhatsApp, reminds them before the visit and brings them back when the next eye test is due. For a typical practice that is worth an estimated R600,000 a year.</p>
        <div className="actions">
          <ButtonLink onClick={() => track('book_demo_click', { placement: 'home_hero' })}>Book a demo</ButtonLink>
          {CONFIG.site.promotionalVideoUrl && <button className="button button--outline" type="button" onClick={onWatch}><Play size={16} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />Watch the video</button>}
          {hasDemoWhatsApp && <a className="button button--text" href={waLink(CONFIG.site.demoWhatsApp, 'Hi SightFlow, I would like to try the WhatsApp demo.')} onClick={() => track('whatsapp_click', { placement: 'hero' })}>Try it on WhatsApp</a>}
        </div>
      </div>

      <div className="hero__stage">
        <div className="hero__photo" ref={photo}>
          <div className="hero__scene">
            <img className="photo" src={media["trial-frame-patient-blur.webp"]} alt="" width={720} height={1080} />
            <Photo name="trial-frame-patient" className="hero__sharp hero__sharp--left" sizes="(max-width: 999px) 100vw, 56vw" priority />
            <Photo name="trial-frame-patient" className="hero__sharp hero__sharp--right" sizes="(max-width: 999px) 100vw, 56vw" priority decorative />
          </div>
        </div>

        <div className="morning">
          <div className="morning__head" role="radiogroup" aria-labelledby="lens-question">
            <div>
              <p id="lens-question">Which is better?</p>
              <p><Swap lens={lens} one={CAPTION[1]} two={CAPTION[2]} /></p>
            </div>
            <div className="lenses">
              {([1, 2] as const).map((option) => (
                <label key={option}>
                  <input className="sr-only" type="radio" name="lens" checked={lens === option} onChange={() => choose(option)} />
                  <span aria-hidden="true">{option}</span>
                  <span className="sr-only">{`${option}: ${CAPTION[option]}, ${formatRand(TAKINGS[option])} by lunch`}</span>
                </label>
              ))}
            </div>
          </div>
          <ul>
            {MORNING.map(({ time, one, two }, index) => (
              <li key={time ?? 'glasses'} style={{ '--row': index } as CSSProperties}>
                <DayRow
                  time={time}
                  name={<Swap lens={lens} one={one.name} two={two.name} />}
                  note={<Swap lens={lens} one={one.note} two={two.note} />}
                  status={one.status === two.status ? <Status kind={one.status} /> : <Swap lens={lens} one={<Status kind={one.status} />} two={<Status kind={two.status} />} />}
                />
              </li>
            ))}
          </ul>
          <p className="morning__total">
            <span>Takings by lunch<small>Example, at {formatRand(visit)} a visit</small></span>
            <strong><RollingNumber value={TAKINGS[lens]} format={formatRand} /></strong>
          </p>
        </div>
      </div>
    </section>
  )
}
