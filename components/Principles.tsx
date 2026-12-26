'use client'

import { useState } from 'react'
import Photo from './Photo'

const notes = [
  ['A room begins with a conversation about the way you live, from the first cup of tea to the last light at night.', 'Daily rituals'],
  ['We take materials to the site. A piece of stone can change colour as the sun crosses a room.', 'Natural light'],
  ['A well-loved chair or a family photograph can be the starting point for an entire home.', 'Personal objects'],
]

export default function Principles() {
  const [index, setIndex] = useState(0)
  return <section className="principles photo-box" id="principles" aria-label="Studio principles">
    <Photo name="study" quality={88}/>
    <div className="frame">
      <h2 className="label">Our philosophy</h2>
      <div className="notes">
        <div aria-live="polite" key={index}>
          <p>{notes[index][0]}</p><span>{notes[index][1]} &nbsp; / &nbsp; 0{index+1}</span>
        </div>
        <div className="dots">{notes.map(([, topic], i) => <button key={topic} aria-label={topic} aria-pressed={index === i} onClick={() => setIndex(i)}/>)}</div>
      </div>
    </div>
  </section>
}
