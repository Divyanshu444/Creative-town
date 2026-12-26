import { Faq, Invitation, PageHeading, Process, Signature } from '@/components/Shared'
import Photo from '@/components/Photo'
import { pageMeta } from '@/lib/seo'
import { studio } from '@/lib/studio'

const intro = 'Creative Town is a Varanasi interior design studio led by ' + studio.designer + '. We design homes, offices and commercial spaces from our studio in Mahmoorganj.'
export const metadata = pageMeta('About our Varanasi studio', intro, '/studio')

export default function StudioPage() {
  return <>
    <div className="frame">
      <PageHeading label="About us" title="Creative Town Design Studio" intro={intro}/>
      <div className="photo-box feature-photo"><Photo name="living" preload quality={88}/></div>
      <div className="story block">
        <h2>Our approach</h2>
        <div><p>We begin with time on site. A busy family kitchen, a shopfront and a reading corner each have a different rhythm. Before we draw a line, we ask what you want to keep and what gets in the way.</p>
        <p>From there we test layouts against real measurements. We compare stone, timber and textiles in the room where you will see them. That way, you can make decisions with the space in front of you.</p>
        <Signature/></div>
      </div>
      <Process detailed/>
      <Invitation/>
    </div>
    <Faq/>
  </>
}
