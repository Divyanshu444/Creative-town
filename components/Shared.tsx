import Link from 'next/link'
import { ArrowUpRight, Plus, Clock3 } from 'lucide-react'
import { processSteps, questions, studio } from '@/lib/studio'
import { articles } from '@/lib/journal'
import Photo from './Photo'

export function TextLink({ href, children }: { href: string, children: React.ReactNode }) {
  return <Link className="text-link" href={href}>{children}<ArrowUpRight size={15}/></Link>
}

export function Signature() {
  return <div className="signature"><span>{studio.designer}</span><small>Interior designer</small></div>
}

export function Process({ detailed = false }: { detailed?: boolean }) {
  return <ol className="process" aria-label="Our design process">
    {processSteps.map(([name, summary], index) => <li key={name}>
      <span>0{index + 1}.</span><h3>{name}</h3>{detailed && <p>{summary}</p>}
    </li>)}
  </ol>
}

export function Faq() {
  return <section id="faq" className="frame faq block">
    <h2>FAQ</h2>
    <div>{questions.map(([q, a]) => <details key={q}>
      <summary>{q}<Plus size={17}/></summary><p>{a}</p>
    </details>)}</div>
  </section>
}

export function JournalList() {
  return <div className="journal-list">{articles.map(article =>
    <Link className="journal-card" key={article.slug} href={'/journal/' + article.slug}>
      <div className="photo-box"><Photo name={article.image} sizes="(max-width: 680px) 90vw, 350px"/></div>
      <h3>{article.name}</h3><p>{article.intro}</p>
      <div className="journal-meta"><span>{article.category}</span><span><Clock3 size={12}/>2 min read</span></div>
    </Link>)}</div>
}

export function PageHeading({label, title, intro, back}: {label: string, title: string, intro?: string, back?: string}) {
  return <div className="page-heading">
    {back ? <Link className="label" href={back}>← &nbsp; {label}</Link> : <span className="label">{label}</span>}
    <h1>{title}</h1>{intro && <p>{intro}</p>}
  </div>
}

export function Invitation({ href = '/contact', label = 'Book a consultation' }: {href?: string, label?: string}) {
  return <Link className="invite" href={href}><span>{label}</span><ArrowUpRight strokeWidth={1.2}/></Link>
}
