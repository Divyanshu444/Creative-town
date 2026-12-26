import { services } from '@/lib/services'
import { pageMeta } from '@/lib/seo'
import { PageHeading, Invitation, TextLink } from '@/components/Shared'
import { ServiceCard } from '@/components/Collections'

const intro = 'Explore our interior design services in Varanasi, from planning the first layout to finding the right chair for a reading corner.'
export const metadata = pageMeta('Interior design services in Varanasi', intro, '/services', 'arches')

export default function ServicesPage() {
  return <div className="frame subpage">
    <PageHeading label="Creative Town" title="Our services" intro={intro}/>
    <div className="service-grid">{services.map(service =>
      <div key={service.slug}>
        <ServiceCard service={service}/><p>{service.intro}</p>
        <TextLink href={'/services/' + service.slug}>Explore service</TextLink>
      </div>)}</div>
    <Invitation/>
  </div>
}
