import type { PhotoName } from './studio'

export type Service = {
  slug: string
  name: string
  image: PhotoName
  intro: string
  project: string
  details: [string, string][]
}

export const services: Service[] = [
  {
    slug: 'residential', name: 'Residential interior design', image: 'gallery', project: 'gallery-house',
    intro: 'A home starts with the people who share it. We plan around the way you cook, host, work and find a little time alone.',
    details: [
      ['Room layouts', 'We start with the furniture you want to keep. We test position and scale on a measured plan, leaving clear paths between the doors, windows and seating.'],
      ['Storage that fits', 'An inventory of what belongs in each room guides the size and position of wardrobes, display shelves and built-in cabinets.'],
      ['Light and privacy', 'We trace natural light across the room, then select curtains, task lights and softer evening lighting for different times of day.'],
    ],
  },
  {
    slug: 'commercial', name: 'Commercial interior design', image: 'stone', project: 'stone-studio',
    intro: 'We plan offices, reception areas and shops around the first few steps a visitor takes and the work your team does every day.',
    details: [
      ['Arrival and circulation', 'Sightlines from the entrance guide the placement of reception, waiting and display areas. We keep staff routes clear of busy visitor paths.'],
      ['Working surfaces', 'We consider footfall, cleaning and daily wear when comparing flooring, desk surfaces and wall finishes. Samples help you see the difference under site lighting.'],
      ['Identity in the details', 'A recurring timber tone, a line of light or a carefully placed sign can make a space recognisable without crowding it.'],
    ],
  },
  {
    slug: 'furniture', name: 'Furniture & decor selection', image: 'dining', project: 'sunlit-table',
    intro: 'A chair, a lamp and a rug change how a room works together. We choose pieces for their scale, material and place in your home.',
    details: [
      ['Furniture plans', 'We measure the space around each piece with drawers open and chairs pulled out, then compare shapes and sizes that leave you room to move.'],
      ['Textiles and lighting', 'Fabric, upholstery and rugs soften sound and bring texture to hard surfaces. We layer pendant, table and floor lighting around the activities in the room.'],
      ['The finishing edit', 'We work with art, ceramics, family objects and greenery you already own, then identify the few additions that will tie the room together.'],
    ],
  },
  {
    slug: 'concept', name: 'Concept development', image: 'arches', project: 'gallery-house',
    intro: 'Before you settle on a tile or a paint colour, we develop a clear idea for the space and show how it could look and feel.',
    details: [
      ['A short design brief', 'We discuss the mood you want, the decisions already made and the constraints that will shape the design.'],
      ['Visual direction', 'Reference images and material samples help us compare colour, proportion and texture. We narrow the options together.'],
      ['A plan to work from', 'An initial layout connects the visual ideas to the actual room. We identify where more detailed drawings or site checks are needed.'],
    ],
  },
  {
    slug: 'renovation', name: 'Renovation & planning', image: 'joinery', project: 'quiet-suite',
    intro: 'An existing room has its own logic. We look at what works, what can be adapted and where a change will make the biggest difference.',
    details: [
      ['Existing conditions', 'We record dimensions, openings and fixed elements. Together we mark the finishes and furniture worth retaining.'],
      ['A sequence of work', 'We group work by room and trade, then identify decisions about lighting, flooring or storage that need to come before installation.'],
      ['New meets old', 'We pay close attention to the points where materials meet, from changes in floor height to the edge of a new cabinet against an old wall.'],
    ],
  },
]
