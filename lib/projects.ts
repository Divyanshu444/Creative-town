import type { PhotoName } from './studio'

export type Project = {
  slug: string
  name: string
  type: 'Residential' | 'Commercial'
  image: PhotoName
  intro: string
  points: { name: string, x: number, y: number, text: string }[]
}

export const projects: Project[] = [
  {
    slug: 'gallery-house', name: 'Modern minimalist living room', type: 'Residential', image: 'gallery',
    intro: 'A family living room imagined as a small gallery. The curve of the stair reappears in the rug and the coffee table.',
    points: [
      { name: 'Sweeping stair', x: 18, y: 46, text: 'The continuous plaster edge keeps the curved stair in view from the sofa. Dark treads give each step a crisp outline.' },
      { name: 'Sculpture niches', x: 57, y: 47, text: 'Three recesses frame the carvings individually. Concealed lights pick out the grain and leave the surrounding wall quiet.' },
      { name: 'Rug and seating', x: 72, y: 82, text: 'A dark ring in the rug marks out the seating group. The round table keeps corners out of the route to the stairs.' },
    ],
  },
  {
    slug: 'stone-studio', name: 'Contemporary reception', type: 'Commercial', image: 'stone',
    intro: 'A reception desk sets the direction for a small office. Pale stone draws the eye from the entrance, while a dark timber passage leads visitors inside.',
    points: [
      { name: 'Linear light', x: 42, y: 43, text: 'A thin pendant follows the long edge of the counter. It brings light down to desk height without blocking the view across the lobby.' },
      { name: 'Display niche', x: 77, y: 48, text: 'One dark vessel stands against a softly lit recess. This small change in depth breaks up the grid of stone slabs.' },
      { name: 'Counter', x: 30, y: 73, text: 'A recessed band of ribbed timber makes the upper slab seem lighter. The same timber returns at the entrance to the corridor.' },
    ],
  },
  {
    slug: 'sunlit-table', name: 'Sunlit dining room', type: 'Residential', image: 'dining',
    intro: 'A breakfast corner planned around a generous oval table. The room moves from bright morning light to a soft pool of light over dinner.',
    points: [
      { name: 'Woven shade', x: 52, y: 16, text: 'The weave lets a little light out to the sides. Its rounded profile mirrors the table below and leaves the window in view.' },
      { name: 'Rush seating', x: 21, y: 71, text: 'Slender arms and open chair backs keep the view to the garden light. The woven seat picks up the texture of the pendant.' },
      { name: 'Pedestal table', x: 55, y: 77, text: 'A central base leaves the outside edge free for an extra place setting. The vertical flutes catch light from the side window.' },
    ],
  },
  {
    slug: 'quiet-suite', name: 'Walnut bedroom suite', type: 'Residential', image: 'suite',
    intro: 'An intimate bedroom with low furniture and a simple, symmetrical plan. The window is kept clear for the changing light of the day.',
    points: [
      { name: 'Bedside pendants', x: 28, y: 39, text: 'Suspending the lights from above frees both bedside tables for a book or a glass of water.' },
      { name: 'Headboard', x: 50, y: 39, text: 'An upholstered wall catches the halo of concealed light behind the headboard, giving the room a softer evening setting.' },
      { name: 'Built-in storage', x: 90, y: 58, text: 'Low walnut drawers follow the side wall. Their recessed pulls and continuous top keep the storage visually quiet.' },
    ],
  },
]
