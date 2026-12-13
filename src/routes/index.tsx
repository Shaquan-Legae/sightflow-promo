import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../lib/page-head'
import { useRef, useState } from 'react'
import { CONFIG, seo } from '../config'
import { calculateRoi, formatRand, roiLines, typicalRoiInputs } from '../lib/calculations'
import { prefersReducedMotion } from '../lib/motion'
import { EyeChart } from '../components/EyeChart'
import { Hero } from '../components/Hero'
import { CountUp } from '../components/Numbers'
import { Photo } from '../components/Photo'
import { Bubble, DayRow, Status, type StatusKind } from '../components/Practice'
import { FinalCta, SectionIntro } from '../components/Primitives'
import { RoiTeaser } from '../components/RoiTeaser'
import { useScrollChat } from '../components/ScrollChat'
import { VideoSlot } from '../components/VideoSlot'

const typical = calculateRoi(typicalRoiInputs)
const { averageVisitValue, averageOutstandingBalance, patientsPerMonth } = typicalRoiInputs

const LEAKS: { title: string; value: number; format: (value: number) => string; copy: string; event: string; status: StatusKind }[] = [
  { title: 'No-shows', value: typical.noShows, format: formatRand, copy: `About ${Math.round(typical.cappedNoShowUplift * patientsPerMonth)} missed visits a month at ${formatRand(averageVisitValue)} each.`, event: 'Lerato, 10:15', status: 'no-show' },
  { title: 'Patients who never come back', value: typical.returning, format: formatRand, copy: `About ${Math.round(0.05 * 12 * patientsPerMonth)} people a year whose next eye test came and went.`, event: 'Thabo, test due in May', status: 'overdue' },
  { title: 'Glasses left in the drawer', value: typical.collections, format: formatRand, copy: `Three pairs a month, each with ${formatRand(averageOutstandingBalance)} still owing.`, event: 'Naledi, ready 19 days', status: 'overdue' },
  { title: 'A front desk stuck on the phone', value: typical.hoursSaved, format: (value) => `${Math.round(value)} hours`, copy: 'Two hours a day spent confirming, rebooking and chasing.', event: '“Are you open Friday?”', status: 'pending' },
]

const SCHEMA = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'SightFlow', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: 'WhatsApp assistant for South African optometry practices.', brand: { '@type': 'Brand', name: 'Nexus Solution' } }

function Home() {
  const [playing, setPlaying] = useState(false)
  const video = useRef<HTMLElement>(null)
  // The steps conversation plays as it scrolls into view, SightFlow typing before each reply.
  const chat = useScrollChat(['patient', 'practice', 'patient', 'practice'])
  const watch = () => {
    setPlaying(true)
    video.current?.querySelector('.video')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' })
  }

  return <>
    <Hero onWatch={watch} />

    <section className="section">
      <div className="container">
        <SectionIntro title="What a typical practice loses every year">Estimates for a practice that sees {patientsPerMonth} patients a month.</SectionIntro>
        <ul className="leaks">
          {LEAKS.map((leak) => (
            <li key={leak.title}>
              <h3>{leak.title}</h3>
              <strong><CountUp value={leak.value} format={leak.format} /></strong>
              <p>{leak.copy}</p>
              <p className={`leaks__event status--${leak.status}`}><span>{leak.event}</span><Status kind={leak.status} /></p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="steps">
      <Photo name="optometrist-consult" sizes="(max-width: 999px) 100vw, 42vw" />
      <div className="steps__body">
        <h2>From a WhatsApp message to a patient in the chair</h2>
        <ol>
          <li>
            <div><h3>A patient messages you</h3><p>On WhatsApp or from your website, at any hour. They want a booking, a new time or news about their glasses.</p></div>
            <div className="thread"><Bubble from="patient" time="19:42" {...chat(0)}>Hi, do you have an eye test open on Friday? It’s for my son.</Bubble></div>
          </li>
          <li>
            <div><h3>SightFlow answers and books</h3><p>It offers open times, confirms the booking, then reminds the patient a day before and an hour before.</p></div>
            <div className="thread">
              <Bubble from="practice" time="19:42" {...chat(1)}>Yes. We have 09:30 or 14:00 with Dr Naidoo. Which suits you?</Bubble>
              <Bubble from="patient" time="19:43" {...chat(2)}>14:00 please</Bubble>
              <Bubble from="practice" time="19:43" {...chat(3)}>Booked. See you on Friday at 14:00.</Bubble>
            </div>
          </li>
          <li>
            <div><h3>Your team sees the whole day</h3><p>Bookings, walk-ins, phone calls and chats sit in one list, and anyone can take over a chat.</p></div>
            <div className="steps__day">
              <DayRow time="13:00" name="Pieter Nel" note="Contact lens fitting" status={<Status kind="completed" />} />
              <DayRow time="14:00" name="Sipho Khumalo" note="Children’s eye test" status={<Status kind="checked-in" />} />
              <DayRow time="15:00" name="Ayanda Cele" note="Eye test" status={<Status kind="confirmed" />} />
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionIntro title="Over R600,000 a year, line by line">What SightFlow could bring back for the same practice. The bigger the line, the bigger the money.</SectionIntro>
        <EyeChart countUp total={{ key: 'total', label: 'Estimated value a year', working: 'All five lines together', value: typical.total }} lines={roiLines(typicalRoiInputs, typical)} />
      </div>
    </section>

    <RoiTeaser />

    {CONFIG.site.promotionalVideoUrl && <section className="section" ref={video}>
      <div className="container">
        <SectionIntro title="See SightFlow at work">A short tour, from the patient’s WhatsApp to your front desk.</SectionIntro>
        <VideoSlot playing={playing} onPlay={() => setPlaying(true)} />
      </div>
    </section>}

    <section className="section section--white">
      <div className="container trust">
        <h2>Made for South African practices</h2>
        <dl>
          <div><dt>Set up with POPIA in mind</dt><dd>We configure your practice around least access, clear responsibility and proper consent.</dd></div>
          <div><dt>Built on Meta’s WhatsApp Business Platform</dt><dd>Patients talk to you in the app they already use every day.</dd></div>
          <div><dt>Month to month</dt><dd>No long contract. Cancel with 30 days notice.</dd></div>
        </dl>
      </div>
    </section>

    <FinalCta title="See what SightFlow can bring back for your practice" placement="home_final">{CONFIG.site.demoMinutes} minutes, with your own numbers on the screen.</FinalCta>
  </>
}

export const Route = createFileRoute("/")({ head: () => ({ ...pageHead(seo.home), scripts: [{ type: 'application/ld+json', children: JSON.stringify(SCHEMA) }] }), component: Home })
