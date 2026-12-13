import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../lib/page-head'
const LEGAL_KEY = 'cookies' as const
import { Link } from '@tanstack/react-router'
import { CONFIG } from '../config'
import { PageHero } from '../components/Primitives'

const content = {
  privacy: { title: 'Privacy policy', intro: 'This template is prepared for review by Nexus Solution before launch.', sections: [{ h: '1. Responsible party', p: `The responsible party is ${CONFIG.site.company}, registration number ${CONFIG.legal.registrationNumber}, with its registered address at ${CONFIG.legal.address}. The information officer is ${CONFIG.legal.informationOfficer}. Contact: ${CONFIG.legal.email}.` }, { h: '2. Information we collect', p: 'When you request a demo or ROI report, we may collect your name, practice name, town, branch count, patient volume, phone number, email address, selected booking slot, source page and campaign parameters. The public website is not intended to collect patient medical information.' }, { h: '3. Why we use it', p: 'We use lead information to respond to your request, schedule and prepare a demonstration, send the requested ROI report, improve the website, and maintain a record of the request. We do not sell personal information.' }, { h: '4. Lawful basis and retention', p: 'We process information with your consent or where reasonably necessary to take steps at your request. We keep lead records only as long as reasonably necessary for these purposes and our legal obligations. You may ask us to correct or delete information, subject to applicable law.' }, { h: '5. Your rights', p: 'You may request access to, correction of, or deletion of your personal information, object to certain processing, or complain to the Information Regulator of South Africa. Contact the information officer using the details above.' }, { h: '6. Service providers', p: 'The website may use Lovable Cloud for lead storage, GoHighLevel for calendar and workflow handoff, Resend for email, and WhatsApp or Meta services for communications. The final launch configuration should document the relevant operator agreements and cross-border safeguards.' }] },
  terms: { title: 'Terms of service', intro: 'This template is a starting point for legal review and is not a substitute for advice from a South African attorney.', sections: [{ h: '1. About the website', p: 'This website describes SightFlow, a software and support service offered by Nexus Solution to optometry practices. Product descriptions, estimates and examples are for information only.' }, { h: '2. Estimates are not guarantees', p: 'Rand values, time savings, calculator outputs and performance statements are estimates for a typical practice. Actual results depend on patient behaviour, practice capacity, pricing, implementation and other factors.' }, { h: '3. Demo requests', p: 'Submitting a demo request does not create a services agreement. Any subscription, setup fee, message cost or support commitment is governed by a separate written agreement.' }, { h: '4. Acceptable use', p: 'You must not misuse the website, submit unlawful content, attempt to disrupt its operation, or use any demo information to make decisions about a patient without appropriate professional judgment and consent.' }, { h: '5. Changes and availability', p: 'We may update the website, copy, calculator assumptions or integrations. We aim to keep the site available but do not guarantee uninterrupted access.' }, { h: '6. Contact', p: `For questions about these terms, contact ${CONFIG.legal.email}. Company details: ${CONFIG.legal.registrationNumber}; ${CONFIG.legal.address}.` }] },
  cookies: { title: 'Cookie notice', intro: 'This template explains the consent approach used on the promotional website.', sections: [{ h: '1. Essential storage', p: 'The site stores a small local preference to remember whether you accepted or declined analytics. This does not contain patient information.' }, { h: '2. Analytics', p: 'Google Analytics 4 and Meta Pixel are configured to load only after you accept analytics in the consent banner. These tools help us understand page visits and conversion events such as demo clicks and ROI report requests.' }, { h: '3. Changing your choice', p: 'You can clear the site data for your browser and revisit the website to see the consent choice again. A production release should add a persistent preference centre if required by the final legal review.' }, { h: '4. Contact', p: `Questions about cookies can be sent to ${CONFIG.legal.email}.` }] },
}

function Legal() {
  const key = LEGAL_KEY
  const page = content[key] || content.privacy
  return <>
    <PageHero title={page.title}>{page.intro}</PageHero>
    <section className="container legal">
      <nav aria-label="Legal pages"><Link activeProps={{ "aria-current": "page" }} to="/privacy">Privacy policy</Link><Link activeProps={{ "aria-current": "page" }} to="/terms">Terms of service</Link><Link activeProps={{ "aria-current": "page" }} to="/cookies">Cookie notice</Link></nav>
      <article>
        {page.sections.map((section) => <section key={section.h}><h2>{section.h}</h2><p>{section.p}</p></section>)}
        <p className="legal__review">Review before launch. These pages intentionally contain editable placeholders for Nexus Solution’s final company and information officer details.</p>
      </article>
    </section>
  </>
}

export const Route = createFileRoute("/cookies")({ head: () => pageHead({ title: "Sightflow | " + content.cookies.title, description: content.cookies.intro }), component: Legal })
