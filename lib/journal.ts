import type { PhotoName } from './studio'

type Article = {
  slug: string
  name: string
  category: string
  image: PhotoName
  intro: string
  service: string
  sections: [string, string][]
}

export const articles: Article[] = [
  {
    slug: 'living-room-layout', name: 'Smart layout planning for a living room that works', category: 'Space planning',
    service: 'residential', image: 'gallery',
    intro: 'Try these three checks with a tape measure before you commit to a new sofa or move a wall.',
    sections: [
      ['Start at the doorway', 'Draw the room from above and mark every opening. Now trace the routes you use most often. If the path from the front door to the balcony cuts between the sofa and the coffee table, try turning the seating group or drawing it away from the wall. In a narrow room, one clear path along an edge can make the whole space easier to use.'],
      ['Test the footprint', 'Use removable tape on the floor to outline the sofa, chairs and table. Put a dining chair where the end of the sofa would sit so you can feel the height as well as the width. Walk past with a tray, pull open the cabinet doors and sit down. Can you reach the table comfortably without leaning far forward?'],
      ['Plan for a different evening', 'Imagine two friends dropping by while someone else needs to read. A movable chair near the window and a small lamp can work as a separate corner most days. Turn the chair towards the sofa when people visit. Test both arrangements before deciding where to put the sockets.'],
    ],
  },
  {
    slug: 'interior-finishes', name: 'Choosing materials that last in everyday use', category: 'Materials',
    service: 'renovation', image: 'stone',
    intro: 'A small showroom sample says little about a busy room. Bring it to the site and see how it handles light, touch and wear.',
    sections: [
      ['Match the finish to the job', 'Think about the surface that gets touched most. At a reception desk it might be the leading edge where visitors put down bags. In a family home it might be the cupboard nearest the entrance. Ask to see how the proposed finish wraps around an edge and how that edge could be repaired.'],
      ['Read samples in pairs', 'Place the flooring sample flat and hold the wall sample upright, just as they will sit in the room. Stand back. A warm grey stone may look almost pink beside a cool white paint. Bring a piece of fabric or wood you already own to see which combination works with it.'],
      ['Return after sunset', 'Check the same pairing under the lights you plan to install. Shine a light across a fluted surface to see the shadows it creates. Look for glare in glass and polished stone from both standing and seated positions. Photograph the samples with their product codes before returning them.'],
    ],
  },
  {
    slug: 'dining-room-lighting', name: 'Common mistakes to avoid when lighting a dining room', category: 'Lighting',
    service: 'furniture', image: 'dining',
    intro: 'The right pendant depends as much on the people sitting around the table as on the shape of the shade.',
    sections: [
      ['Centring the light on the room', 'A dining table may sit off-centre to make room for a sideboard or a walkway. Confirm the position of the table first. Mark its centre on the floor and line up the pendant with that point. For an extendable table, check the centre with the leaves both open and closed.'],
      ['Choosing a shade from a photograph', 'Make a rough paper model of the shade and ask someone to hold it above the table. Sit opposite each other. If the shade blocks a face, lift it a little. If a bare bulb comes into view, look for a deeper shade or a diffuser. Repeat the test from the entrance.'],
      ['Leaving the edges dark', 'A single bright pool of light can make the rest of the room feel smaller. Try a low lamp on the sideboard or a soft wash of light on a textured wall. Give the secondary light its own switch so the table can stay bright for homework and softer for dinner.'],
    ],
  },
]
