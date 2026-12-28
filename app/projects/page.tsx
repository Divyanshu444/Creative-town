import { Invitation, PageHeading } from '@/components/Shared'
import { ProjectGrid } from '@/components/Collections'
import Films from '@/components/Films'
import { pageMeta } from '@/lib/seo'

const intro = 'Tour an open-plan apartment, compare two modular kitchens and step inside a salon in these short films of Creative Town interiors.'
export const metadata = pageMeta('Interior design portfolio', intro, '/projects', '/work/apartment.webp')

export default function ProjectsPage() {
  return <div className="frame subpage">
    <PageHeading label="Portfolio" title="Client projects" intro={intro}/>
    <Films/>
    <section id="concepts" className="concepts" aria-labelledby="concept-heading">
      <span className="label">Studio studies</span>
      <h2 id="concept-heading">Design concepts</h2>
      <p>Explore these illustrated rooms and select a detail to see how we’d use it in a space.</p>
      <ProjectGrid/>
    </section>
    <Invitation/>
  </div>
}
