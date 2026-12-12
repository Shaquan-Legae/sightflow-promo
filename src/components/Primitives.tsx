import { Check, ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { track } from '../lib/analytics'
import { LetterChart } from './LetterChart'

type Variant = 'primary' | 'outline' | 'light' | 'text'

export function ButtonLink({ children, href = '/book-demo', variant = 'primary', onClick }: { children: ReactNode; href?: string; variant?: Variant; onClick?: () => void }) {
  return <Link className={`button button--${variant}`} to={href} onClick={onClick}>{children}</Link>
}

export function CheckItem({ children }: { children: ReactNode }) {
  return <li><Check size={18} strokeWidth={1.75} aria-hidden="true" /><span>{children}</span></li>
}

export function FAQItem({ question, answer }: { question: string; answer: string }) {
  return <details className="faq-item"><summary>{question}<ChevronDown size={20} strokeWidth={1.75} aria-hidden="true" /></summary><p>{answer}</p></details>
}

export function PageHero({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="page-hero container">
      <h1>{title}</h1>
      <div><p className="lead">{children}</p>{actions && <div className="actions">{actions}</div>}</div>
    </section>
  )
}

export function SectionIntro({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="intro"><h2>{title}</h2>{children && <p>{children}</p>}</div>
}

/** Closes every page. The letter chart on the wall spells the product's name. */
export function FinalCta({ title, children, placement, href = '/book-demo', secondary }: { title: string; children: ReactNode; placement: string; href?: string; secondary?: ReactNode }) {
  const book = () => track('book_demo_click', { placement })
  return (
    <section className="final-cta">
      <div className="container">
        <div>
          <h2>{title}</h2>
          <p>{children}</p>
          <div className="actions">
            {href.startsWith('#') ? <a className="button button--light" href={href} onClick={book}>Book a demo</a> : <ButtonLink href={href} variant="light" onClick={book}>Book a demo</ButtonLink>}
            {secondary}
          </div>
        </div>
        <LetterChart />
      </div>
    </section>
  )
}
