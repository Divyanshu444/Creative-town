export const studio = {
  name: 'Creative Town Design Studio',
  designer: 'Gyanendra Maheshwari',
  email: 'creativetownvns@gmail.com',
  phones: ['9335792944', '8299851421', '8081179770', '8299840778'],
  street: 'Plot No. 52, Shiva Ji Nagar Colony, Mahmoorganj',
  city: 'Varanasi',
  pin: '221010',
}

export const address = `${studio.street}, ${studio.city} – ${studio.pin}`
export const directions = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address + ', India')
export const phoneLabel = (number: string) => `+91 ${number.slice(0, 5)} ${number.slice(5)}`

export const navigation = [
  ['Home', '/'], ['About us', '/studio'], ['Services', '/services'],
  ['Projects', '/projects'], ['Journal', '/journal'], ['Contact', '/contact'],
]

export const images = {
  hero: 'Sunlight falling across oak panelling and a plaster wall beside a tall ficus',
  living: 'Cream linen sofa, walnut table and a curved lounge chair in afternoon light',
  atelier: 'A low sectional sofa against a double-height wall of walnut slats',
  arches: 'A courtyard tree framed by a series of plaster arches',
  study: 'A cantilevered stone desk between a garden window and built-in bookshelves',
  suite: 'Bedroom suite with a backlit headboard, brass pendants and an upholstered bench',
  gallery: 'Curved staircase, carved figures and a circular rug in a light-filled living room',
  stone: 'Limestone reception desk below a slim pendant against a tiled stone wall',
  dining: 'An oval oak dining table, rush chairs and a woven pendant beside a tall window',
  joinery: 'Full-height walnut wardrobes beside a recessed stone window seat',
}
export type PhotoName = keyof typeof images

export const processSteps = [
  ['Discovery', 'We walk through your space and talk about routines, priorities and budget.'],
  ['Space planning', 'We map the furniture, storage and paths between rooms.'],
  ['Design details', 'We bring finishes, lighting and joinery together in a room-by-room plan.'],
  ['Installation', 'We coordinate the final fit and check each detail with you on site.'],
]

export const questions = [
  ['What services do you offer?', 'We design residential and commercial interiors. You can also work with us on an early design concept, a renovation plan, or furniture and decor for an existing room.'],
  ['How do I get started with a project?', 'Send a short description of your space, its location and what you want to change. A floor plan or a few photos will help us prepare for the first conversation.'],
  ['How much will my project cost?', 'Room sizes, the amount of custom work and your choice of finishes all affect the estimate. Share your priorities and a budget range so we can suggest where to spend and where to simplify.'],
  ['How long does an interior project take?', 'Selecting furnishings for one room usually takes less time than a renovation involving several trades. We discuss design reviews, material lead times and installation dates once we know the scope.'],
  ['Can you work with my existing furniture?', 'Yes. Tell us which pieces you love and share their measurements. We can plan circulation around them and choose new finishes, fabrics and lighting to complement them.'],
]
