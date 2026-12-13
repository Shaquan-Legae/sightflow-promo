import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../lib/page-head'
import { seo } from '../config'
import { FinalCta, PageHero } from '../components/Primitives'
import { RoiCalculator } from '../components/RoiCalculator'

const ASSUMPTIONS = [
  { line: 'Patients who come back', how: '5% of your yearly visits come back when they are reminded. Each pays your average visit value, and one in three buys glasses at R3,500.' },
  { line: 'Fewer no-shows', how: '5% more of your booked visits are kept. If your no-show rate is already below 5%, we use your rate.' },
  { line: 'Glasses collected and paid', how: 'Three more pairs collected each month, at your average outstanding balance.' },
  { line: 'Front desk time', how: 'Two hours saved a day, 22 days a month, at what your front desk costs an hour.' },
  { line: 'New patients from reviews', how: '1% more business on your yearly turnover.' },
]

function Roi() {
  return <>
    <PageHero title="See the value in your own numbers">These are the numbers of a typical practice. Change them until they look like yours.</PageHero>
    <section className="container roi-section"><RoiCalculator /></section>

    <section className="section section--white">
      <div className="container assumptions">
        <div><h2>How we worked it out</h2><p>Every figure is an estimate, not a guarantee. Your result depends on your patients, prices, capacity and how your team uses the system.</p></div>
        <dl>{ASSUMPTIONS.map(({ line, how }) => <div key={line}><dt>{line}</dt><dd>{how}</dd></div>)}</dl>
      </div>
    </section>

    <FinalCta title="Bring your estimate to the demo" placement="roi_final">We will go through the five lines with you and see which ones hold up in your practice.</FinalCta>
  </>
}

export const Route = createFileRoute("/roi")({ validateSearch: (s: Record<string, unknown>): { patients?: number } => ({ ...(Number(s["patients"]) > 0 ? { patients: Number(s["patients"]) } : {}) }), head: () => pageHead(seo.roi), component: Roi })
