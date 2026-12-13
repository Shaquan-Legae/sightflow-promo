import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../lib/page-head'
import { CONFIG, hasBusinessPhone, hasCalendar, hasDemoWhatsApp, phoneLink, seo, waLink } from '../config'
import { track } from '../lib/analytics'
import { LeadForm } from '../components/LeadForm'
import { Photo } from '../components/Photo'
import { ButtonLink, FinalCta } from '../components/Primitives'

function BookDemo() {
  return <>
    <section className="container book">
      <div className="book__copy">
        <h1>Book a <span>{CONFIG.site.demoMinutes}-minute</span> demo</h1>
        <p className="lead">Tell us a little about your practice and we will build the demo around it.</p>
      </div>
      <div className="book__next">
        <h2>What happens next</h2>
        <ol>
          <li><strong>We message you on WhatsApp</strong>A person checks your details and agrees a time with you.</li>
          <li><strong>We use your numbers</strong>You see bookings, reminders, recall and collections as they would run in your practice.</li>
          <li><strong>You get a first-week plan</strong>It lists what we set up and what we need from you.</li>
        </ol>
      </div>
      <div className="book__form" id="demo-form">
        <LeadForm sourcePage="/book-demo" />
        {(hasDemoWhatsApp || hasBusinessPhone) && <p className="book__contact">Rather talk now?
          {hasDemoWhatsApp && <a href={waLink(CONFIG.site.demoWhatsApp)} onClick={() => track('whatsapp_click', { placement: 'book_demo' })}>Try it on WhatsApp</a>}
          {hasBusinessPhone && <a href={phoneLink(CONFIG.site.phone)}>Call {CONFIG.site.phone}</a>}
        </p>}
      </div>
    </section>

    {hasCalendar
      ? <section className="section section--white"><div className="container calendar"><h2>Or pick a time now</h2><iframe title="Choose a time for your SightFlow demo" src={CONFIG.site.calendarEmbedUrl} loading="lazy" /></div></section>
      : <Photo name="slit-lamp-close" className="wide-photo" sizes="100vw" />}

    <FinalCta title={`${CONFIG.site.demoMinutes} minutes, with your own numbers`} placement="demo_final" href="#demo-form" secondary={<ButtonLink href="/roi" variant="text">Open the ROI Calculator</ButtonLink>}>Or start with the calculator. It takes about a minute and gives us a good place to begin.</FinalCta>
  </>
}

export const Route = createFileRoute("/book-demo")({ head: () => pageHead(seo.demo), component: BookDemo })
