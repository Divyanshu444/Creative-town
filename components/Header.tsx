'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Box, X } from 'lucide-react'
import { navigation, phoneLabel, studio } from '@/lib/studio'
import Brand from './Brand'

export default function Header() {
  const path = usePathname()
  const drawer = useRef<HTMLDialogElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    const bar = header.current!
    const onScroll = () => {
      const compact = window.scrollY > 68
      if (bar.classList.contains('compact') !== compact) bar.classList.toggle('compact', compact)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [path])
  function close() { drawer.current?.close() }
  const links = navigation.map(([label, href]) =>
    <Link key={href} href={href} aria-current={path === href ? 'page' : href !== '/' && path.startsWith(href + '/') ? 'location' : undefined} onClick={close}>{label}</Link>)
  const study = <Link className="study-link" href="/#furniture" onClick={close}><Box size={16} strokeWidth={1.5} aria-hidden="true"/>3D studio</Link>

  return <header ref={header} className={path === '/' ? 'topbar on-hero' : 'topbar'}>
    <div className="frame topbar-inner">
      <Brand />
      <nav className="main-nav" aria-label="Main">{links.slice(0, 5)}{study}</nav>
      <div className="bar-actions">
        <Link href="/contact" className="button consult">
          <span className="full-action">Book a consultation</span><span className="short-action">Contact</span>
          <ArrowUpRight size={16}/>
        </Link>
        <button type="button" aria-label="Open menu" aria-haspopup="dialog" className="menu-trigger" onClick={() => drawer.current?.showModal()}>
          <span/><span/>
        </button>
      </div>
    </div>
    <dialog className="drawer" ref={drawer} aria-label="Site menu" onClick={event => { if(event.target === drawer.current) close() }}>
      <div className="drawer-panel">
        <div className="drawer-head"><span className="label">Creative Town</span><button aria-label="Close menu" onClick={close}><X/></button></div>
        <nav aria-label="All pages">{links}{study}</nav>
        <div className="drawer-contact">
          <a href={'tel:+91' + studio.phones[0]}>{phoneLabel(studio.phones[0])}</a>
          <a href={'mailto:' + studio.email}>{studio.email}</a>
        </div>
      </div>
    </dialog>
  </header>
}
