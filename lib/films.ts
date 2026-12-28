export type Film = {
  slug: string
  name: string
  type: 'Residential' | 'Commercial'
  seconds: number
  description: string
  wide?: boolean
  coverClass?: string
}

export const films: Film[] = [
  {
    slug: 'apartment', name: 'Open-plan apartment', type: 'Residential', seconds: 14, wide: true,
    description: 'A slim counter divides the kitchen and living area. Backlighting frames the TV and the upholstered headboard in the bedroom.',
  },
  {
    slug: 'taupe-kitchen', name: 'Taupe kitchen', type: 'Residential', seconds: 8,
    coverClass: 'kitchen-cover',
    description: 'Two lines of warm light run along the taupe cabinets. The lower strip lights the worktop below the open shelf.',
  },
  {
    slug: 'dining-room', name: 'Living & dining', type: 'Residential', seconds: 15,
    coverClass: 'dining-cover',
    description: 'Framed panels carry a soft pink and grey pattern from the dining table to the corner sofa.',
  },
  {
    slug: 'glass-lights', name: 'Glass pendants', type: 'Residential', seconds: 14,
    description: 'Small glass pendants hang over a counter. A square chandelier scatters light through rows of clear drops.',
  },
  {
    slug: 'graphite-kitchen', name: 'Graphite kitchen', type: 'Residential', seconds: 10,
    description: 'Pale wall cabinets meet a dark worktop and graphite drawers. A fine copper-coloured line follows the drawer fronts around the corner.',
  },
  {
    slug: 'salon', name: 'Styling salon', type: 'Commercial', seconds: 15,
    description: 'Globe lights sit between the styling mirrors. A change from textured walls to a leaf print marks the quieter wash area.',
  },
  {
    slug: 'media-room', name: 'Media wall', type: 'Residential', seconds: 10,
    description: 'Warm cove lighting reflects in the glossy panels. A pale surround frames the space for a screen above a low console.',
  },
]
