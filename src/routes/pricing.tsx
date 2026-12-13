import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../lib/page-head'
import { Minus, Plus } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { CONFIG, seo } from '../config'
import { calculateRoi, formatRand, typicalRoiInputs } from '../lib/calculations'
import { track } from '../lib/analytics'
import { CountUp, RollingNumber } from '../components/Numbers'
import { Photo } from '../components/Photo'
import { ButtonLink, CheckItem, FAQItem, FinalCta, PageHero } from '../components/Primitives'

const { singleBranch, extraBranch, setupFee, groupLabel, term, vatNote } = CONFIG.pricing
const monthlyValue = calculateRoi(typicalRoiInputs).total / 12

function Pricing() {
  const [branches, setBranches] = useState(2)
  const book = (placement: string) => () => track('book_demo_click', { placement })
  return <>
    <PageHero title={'One price per branch, month\u00a0to\u00a0month'}>Start with one branch and add more as you grow. {vatNote}</PageHero>

    <section className="container pricing-section">
      <div className="prices">
        <article className="price price--navy">
          <h2>One branch</h2>
          <p className="price__figure"><strong><CountUp value={singleBranch} format={formatRand} /></strong> a month</p>
          <p>Everything one practice needs to book, remind, recall and collect.</p>
          <ul>
            <CheckItem>WhatsApp booking assistant</CheckItem>
            <CheckItem>Website booking widget</CheckItem>
            <CheckItem>Appointment reminders and recall</CheckItem>
            <CheckItem>Dashboard, chats and staff roles</CheckItem>
          </ul>
          <ButtonLink variant="light" onClick={book('pricing_single')}>Book a demo</ButtonLink>
        </article>

        <article className="price">
          <h2>Each extra branch</h2>
          <p className="price__figure"><strong><CountUp value={extraBranch} format={formatRand} /></strong> a month</p>
          <div className="price__stepper">
            <button type="button" aria-label="One branch fewer" disabled={branches <= 2} onClick={() => setBranches(branches - 1)}><Minus size={18} strokeWidth={1.75} aria-hidden="true" /></button>
            <button type="button" aria-label="One branch more" disabled={branches >= 4} onClick={() => setBranches(branches + 1)}><Plus size={18} strokeWidth={1.75} aria-hidden="true" /></button>
            <p aria-live="polite">{branches} branches cost <strong><RollingNumber value={singleBranch + (branches - 1) * extraBranch} format={formatRand} /></strong> a month in total</p>
          </div>
          <ul>
            <CheckItem>The same standards in every branch</CheckItem>
            <CheckItem>Roles and a view for each branch</CheckItem>
            <CheckItem>One support contact for the group</CheckItem>
          </ul>
          <ButtonLink variant="outline" onClick={book('pricing_extra')}>Book a demo</ButtonLink>
        </article>

        <article className="price">
          <h2>Five branches or more</h2>
          <p className="price__figure"><strong>{groupLabel}</strong> for a group price</p>
          <p>We plan the rollout and patient volume with you, branch by branch.</p>
          <ul>
            <CheckItem>A rollout plan for the whole group</CheckItem>
            <CheckItem>Central view, managed locally</CheckItem>
            <CheckItem>A price built around your group</CheckItem>
          </ul>
          <ButtonLink variant="outline" onClick={book('pricing_group')}>Talk to us</ButtonLink>
        </article>
      </div>
      <p className="prices__setup"><strong><CountUp value={setupFee} format={formatRand} /></strong> once-off setup. {term}</p>
    </section>

    <section className="section section--highlight">
      <div className="container scale" style={{ '--ratio': Math.sqrt(singleBranch / monthlyValue).toFixed(4) } as CSSProperties}>
        <h2>The price next to what it could bring back</h2>
        <div className="scale__figures">
          <p><strong><CountUp value={singleBranch} format={formatRand} /></strong><span>You pay each month</span></p>
          <p><strong><CountUp value={monthlyValue} format={formatRand} /></strong><span>A typical practice could win back each month</span></p>
        </div>
        <p>Both figures are drawn to the same scale. The second is an estimate, so <ButtonLink href="/roi" variant="text">check it with your own numbers</ButtonLink></p>
      </div>
    </section>

    <section className="section">
      <div className="container setup">
        <Photo name="frames-on-shelf" sizes="(max-width: 999px) 100vw, 600px" />
        <div>
          <h2>What the setup fee covers</h2>
          <dl>
            <div><dt>Your WhatsApp number</dt><dd>We help you get the business channel ready.</dd></div>
            <div><dt>Training and handover</dt><dd>Your team knows what happens when a patient asks something new.</dd></div>
            <div><dt>Message costs explained</dt><dd>WhatsApp charges for messages separately. We go through those costs, and how support works, before you launch.</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section className="section section--white">
      <div className="container faq">
        <h2>Questions practices ask</h2>
        <div>
          <FAQItem question="Is there a long contract?" answer="No. SightFlow is month to month with 30 days notice." />
          <FAQItem question="What about WhatsApp message costs?" answer="They are separate from the SightFlow subscription. We explain what WhatsApp charges, and what is included, before your practice goes live." />
          <FAQItem question="How do you handle POPIA and patient data?" answer="We set up your practice around least access, clear responsibility and appropriate consent." />
          <FAQItem question="Do we need to replace our practice software?" answer="No. SightFlow can run next to the tools you already use. We start with where it should hand over to your team." />
          <FAQItem question="How long does setup take?" answer="About a week, once we have your services, hours, common questions and WhatsApp details." />
        </div>
      </div>
    </section>

    <FinalCta title="Let’s price it around your practice" placement="pricing_final">Tell us how many branches you have and we will work it out with you.</FinalCta>
  </>
}

export const Route = createFileRoute("/pricing")({ head: () => pageHead(seo.pricing), component: Pricing })
