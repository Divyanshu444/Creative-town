import { notFound } from 'next/navigation'
import { projects } from '@/lib/projects'
import { pageMeta } from '@/lib/seo'
import { PageHeading, Invitation, TextLink } from '@/components/Shared'
import { RoomDetails } from '@/components/Collections'
import TableViewer from '@/components/TableViewer'

type Route = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => projects.map(({slug}) => ({slug}))

async function findProject({ params }: Route) {
  const { slug } = await params
  return projects.find(p => p.slug === slug) ?? notFound()
}

export async function generateMetadata(route: Route) {
  const room = await findProject(route)
  return pageMeta(room.name + ' concept', room.intro, '/projects/' + room.slug, room.image)
}

export default async function ProjectPage(route: Route) {
  const room = await findProject(route)
  const next = projects[(projects.indexOf(room) + 1) % projects.length]
  return <div className="frame subpage">
    <PageHeading label={'Projects / ' + room.type + ' concept'} back="/projects#concepts" title={room.name} intro={room.intro}/>
    <RoomDetails room={room}/>
    {room.slug === 'sunlit-table' && <TableViewer/>}
    <div><TextLink href={'/projects/' + next.slug}>Next room · {next.name}</TextLink></div>
    <Invitation href={'/contact?project=' + room.slug} label="Use this as inspiration"/>
  </div>
}
