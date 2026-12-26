import { Suspense } from 'react'
import { pageMeta } from '@/lib/seo'
import { PageHeading } from '@/components/Shared'
import { ContactDetails } from '@/components/Footer'
import Brief from '@/components/Brief'

const intro = 'Planning a home, office or renovation in Varanasi? Contact Creative Town in Mahmoorganj to discuss your space and arrange a consultation.'
export const metadata = pageMeta('Contact our Varanasi studio', intro, '/contact', 'study')

export default function ContactPage() {
  return <div className="frame subpage">
    <PageHeading label="Contact the studio" title="Get in touch" intro={intro}/>
    <div className="contact-layout">
      <ContactDetails all/>
      <Suspense fallback={<p>Preparing your brief…</p>}><Brief/></Suspense>
    </div>
  </div>
}
