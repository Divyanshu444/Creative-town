import Link from 'next/link'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { address, directions, navigation, phoneLabel, studio } from '@/lib/studio'
import { services } from '@/lib/services'
import Brand from './Brand'

export function ContactDetails({ all = false }: { all?: boolean }) {
  return <address className="contact-info">
    <div><span className="label">Email</span><a href={'mailto:' + studio.email}>{studio.email}</a></div>
    <div><span className="label">Phone</span>
      {studio.phones.slice(0, all ? 4 : 1).map(p => <a key={p} href={'tel:+91' + p}>{phoneLabel(p)}</a>)}
    </div>
    <div><span className="label">Studio</span><a href={directions} target="_blank" rel="noopener noreferrer">{address} <ArrowUpRight size={16} /></a></div>
  </address>
}

export default function Footer() {
  return <footer id="contact" className="footer">
    <div className="frame footer-main">
      <div className="footer-nav">
        <Brand />
        <div><h3 className="label">Explore</h3>{navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div>
        <div><h3 className="label">Services</h3>{services.map(s => <Link key={s.slug} href={'/services/' + s.slug}>{s.name}</Link>)}</div>
      </div>
      <div>
        <Link className="footer-title" href="/contact"><h2>Get in touch</h2><ArrowUpRight size={62} strokeWidth={1}/></Link>
        <ContactDetails/>
      </div>
    </div>
    <div className="legal">© {new Date().getFullYear()} {studio.name}<a href="#top" aria-label="Back to top" className="circle"><ArrowUp size={16}/></a></div>
  </footer>
}
