import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../lib/page-head'
import { CONFIG, hasDemoWhatsApp, seo, waLink } from '../config'
import { track } from '../lib/analytics'
import { BookingStory } from '../components/BookingStory'
import { Features } from '../components/Features'
import { Photo } from '../components/Photo'
import { ButtonLink, FinalCta, PageHero, SectionIntro } from '../components/Primitives'

function HowItWorks() {
  return <>
    <PageHero title="From first message to collected glasses" actions={<>
      <ButtonLink onClick={() => track('book_demo_click', { placement: 'how_hero' })}>Book a demo</ButtonLink>
      {hasDemoWhatsApp && <a className="button button--outline" href={waLink(CONFIG.site.demoWhatsApp)} onClick={() => track('whatsapp_click', { placement: 'how_hero' })}>Try it on WhatsApp</a>}
    </>}>SightFlow handles the messages that keep your front desk busy. Your team stays in charge of every one of them.</PageHero>
    <Photo name="slit-lamp-exam" className="wide-photo" sizes="100vw" priority />

    <section className="section section--navy">
      <div className="container">
        <SectionIntro title="Follow one booking" />
        <BookingStory />
      </div>
    </section>

    <section className="section section--white">
      <div className="container"><Features /></div>
    </section>

    <section className="section">
      <div className="container setup">
        <Photo name="trial-frame-fitting" sizes="(max-width: 999px) 100vw, 600px" />
        <div>
          <h2>Live in about a week</h2>
          <ol>
            <li>You share your services, hours and the questions patients ask.</li>
            <li>We set up the booking and reminder rules.</li>
            <li>Your team tests it with real questions before launch.</li>
            <li>We hand over, with a simple plan for keeping it current.</li>
          </ol>
        </div>
      </div>
    </section>

    <FinalCta title={`See it run in a ${CONFIG.site.demoMinutes}\u2011minute demo`} placement="how_final">Bring a few questions your patients always ask. We will show you how SightFlow answers them.</FinalCta>
  </>
}

export const Route = createFileRoute("/how-it-works")({ head: () => pageHead(seo.how), component: HowItWorks })
