import type { ReactNode } from 'react'
import { formatRand, typicalRoiInputs } from '../lib/calculations'
import { Bubble, DayRow, Status } from './Practice'

type Feature = { title: string; copy: string; proof: ReactNode }

const CHAPTERS: { title: string; features: Feature[] }[] = [
  {
    title: 'Before the visit',
    features: [
      {
        title: 'Booking on WhatsApp',
        copy: 'SightFlow asks which service the patient needs, offers open times, and books or reschedules in the chat.',
        proof: <div className="proof proof--slots"><p>Friday with Dr Naidoo</p><ul><li>09:30</li><li data-on="true">14:00</li><li>15:15</li></ul></div>,
      },
      {
        title: 'Reminders patients can answer',
        copy: 'A confirmation first, then a reminder 24 hours before and one hour before. Patients confirm or move the visit from the message.',
        proof: <div className="proof proof--reminder"><Bubble from="practice">Your eye test is tomorrow at 14:00 with Dr Naidoo.</Bubble><ul><li>Confirm</li><li>Move it</li></ul></div>,
      },
      {
        title: 'Booking from your website',
        copy: 'A small widget on your site lets visitors book without looking for a phone number.',
        proof: <div className="proof proof--widget"><dl><div><dt>Service</dt><dd>Contact lens fitting</dd></div><div><dt>Day</dt><dd>Saturday</dd></div></dl><p>See open times</p></div>,
      },
    ],
  },
  {
    title: 'After the visit',
    features: [
      {
        title: 'Eye test recall',
        copy: 'Patients hear from you 90, 7 and 3 days before their 24‑month eye test is due.',
        proof: <div className="proof proof--recall"><ol><li>90 days</li><li>7</li><li>3</li><li>Due</li></ol></div>,
      },
      {
        title: 'Glasses collection',
        copy: 'Patients are told when their glasses are ready, with a friendly follow-up after three and seven days.',
        proof: <div className="proof proof--collect"><ol><li><span>Monday</span>“Your glasses are ready”</li><li><span>Thursday</span>First follow-up</li><li><span>Friday</span>Collected, {formatRand(typicalRoiInputs.averageOutstandingBalance)} paid</li></ol></div>,
      },
      {
        title: 'Reviews',
        copy: 'Happy patients get your Google review link. Unhappy ones reach you privately, so you can put it right first.',
        proof: <div className="proof proof--reviews"><dl><div><dt>“Very happy”</dt><dd>Google review</dd></div><div><dt>“I waited too long”</dt><dd>Private note</dd></div></dl></div>,
      },
    ],
  },
  {
    title: 'For your team',
    features: [
      {
        title: 'One view of the day',
        copy: 'Calendar, walk-ins, phone bookings, patients, full WhatsApp chats and staff roles, all in one place.',
        proof: <div className="proof proof--day"><DayRow time="09:00" name="Zanele Dube" note="Walk-in" status={<Status kind="checked-in" />} /><DayRow time="09:30" name="Pieter Nel" note="Phone" status={<Status kind="confirmed" />} /><DayRow time="10:00" name="Ayesha Khan" note="WhatsApp" status={<Status kind="confirmed" />} /></div>,
      },
      {
        title: 'Every branch, every language',
        copy: 'Multi-branch support, role controls and replies in the patient’s own language as your group grows.',
        proof: <div className="proof proof--branches"><dl><div><dt>Rosebank</dt><dd>Hello, Zanele</dd></div><div><dt>Umhlanga</dt><dd>Sawubona, Zanele</dd></div><div><dt>Stellenbosch</dt><dd>Goeie môre, Zanele</dd></div></dl></div>,
      },
    ],
  },
]

export function Features() {
  return <>
    {CHAPTERS.map((chapter) => (
      <div className="chapter" key={chapter.title}>
        <h2>{chapter.title}</h2>
        <ul>
          {chapter.features.map((feature) => (
            <li key={feature.title}>
              <div><h3>{feature.title}</h3><p>{feature.copy}</p></div>
              {feature.proof}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </>
}
