import { Invitation, PageHeading } from '@/components/Shared'
import { ProjectGrid } from '@/components/Collections'
import { pageMeta } from '@/lib/seo'

const intro = 'Explore residential and commercial design concepts from Creative Town. Select a room to see the details behind its materials, lighting and layout.'
export const metadata = pageMeta('Interior design concepts', intro, '/projects', 'gallery')

export default function ProjectsPage() {
  return <div className="frame subpage">
    <PageHeading label="Projects" title="Design concepts" intro={intro}/>
    <ProjectGrid/>
    <Invitation/>
  </div>
}
