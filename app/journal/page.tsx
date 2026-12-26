import { JournalList, PageHeading } from '@/components/Shared'
import { pageMeta } from '@/lib/seo'

const intro = 'Practical notes from our interior design studio on planning a room, choosing materials and working with light.'
export const metadata = pageMeta('Interior design journal', intro, '/journal', 'dining')

export default function JournalPage() {
  return <div className="frame subpage">
    <PageHeading label="Creative Town" title="Design journal" intro={intro}/>
    <JournalList/>
  </div>
}
