import { notFound } from 'next/navigation'
import { services } from '@/lib/services'
import { projects } from '@/lib/projects'
import { pageMeta, url } from '@/lib/seo'
import { PageHeading, Invitation, TextLink } from '@/components/Shared'
import Photo from '@/components/Photo'
import TableViewer from '@/components/TableViewer'

type Route = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => services.map(({slug}) => ({slug}))

async function findService({ params }: Route) {
  const { slug } = await params
  return services.find(item => item.slug === slug) ?? notFound()
}

export async function generateMetadata(route: Route) {
  const s = await findService(route)
  return pageMeta(s.name + ' in Varanasi', s.intro, '/services/' + s.slug, s.image)
}

export default async function ServicePage(route: Route) {
  const s = await findService(route)
  const project = projects.find(p => p.slug === s.project)!
  const data = {
    '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.intro,
    areaServed: 'Varanasi', provider: { '@id': url('/#studio') }, url: url('/services/' + s.slug),
  }

  return <div className="frame subpage">
    <PageHeading label="All services" back="/services" title={s.name} intro={s.intro}/>
    <div className="service-story">
      <div className="photo-box"><Photo name={s.image} sizes="(max-width: 680px) 90vw, 515px" preload quality={88}/></div>
      <div>{s.details.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
        <div><TextLink href={'/projects/' + project.slug}>Explore the {project.name.toLowerCase()}</TextLink></div>
        {s.slug === 'furniture' && <TableViewer/>}
      </div>
    </div>
    <Invitation href={'/contact?service=' + s.slug} label="Discuss this service"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}/>
  </div>
}
