import Link from 'next/link'
import { pageMeta } from '@/lib/seo'
import Photo from '@/components/Photo'
import Hero from '@/components/Hero'
import { Faq, JournalList, Process, Signature, TextLink } from '@/components/Shared'
import { Collection } from '@/components/Collections'
import Principles from '@/components/Principles'
import Tour from '@/components/Tour'
import TableViewer from '@/components/TableViewer'

export const metadata = pageMeta('Interior Designers in Varanasi', 'Creative Town is an interior design studio in Mahmoorganj, Varanasi. Explore residential and commercial interiors, furniture selection and renovation planning.', '/')

function About() {
  return <section className="frame block about" id="about">
    <div className="about-grid">
      <Link href="/studio" className="photo-box"><Photo name="atelier" sizes="(max-width: 680px) 90vw, 340px"/></Link>
      <div className="about-title"><span className="label">About the studio</span><h2>A room begins with how you live in it.</h2></div>
      <div className="about-info">
        <p>We start with a walk through your space. Where does the morning light fall? Where does everyone gather? Your answers guide the layout, the materials and even the height of a shelf.</p>
        <TextLink href="/studio">Meet the studio</TextLink>
        <Signature/>
      </div>
    </div>
    <Process/>
  </section>
}

export default function Home() {
  return <>
    <Hero/>
    <About/>
    <Collection type="services"/>
    <Principles/>
    <Collection type="projects"/>
    <TableViewer inline/>
    <Tour/>
    <Faq/>
    <section className="block journal" id="journal">
      <div className="frame">
        <div className="section-heading">
          <div><span className="label">Studio journal</span><h2>Insights from our design studio</h2></div>
          <div className="section-copy"><p>Practical ideas for choosing materials, planning layouts and making the most of natural light.</p><TextLink href="/journal">Visit the journal</TextLink></div>
        </div>
        <JournalList/>
      </div>
    </section>
  </>
}
