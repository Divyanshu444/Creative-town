'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { services, type Service } from '@/lib/services'
import { projects, type Project } from '@/lib/projects'
import Photo from './Photo'

export function ServiceCard({ service }: { service: Service }) {
  return <Link className="photo-box service-card" href={'/services/' + service.slug}>
    <Photo name={service.image} sizes="(max-width: 680px) 78vw, (max-width: 1000px) 44vw, 33vw"/>
    <h3>{service.name}</h3><ArrowUpRight className="card-arrow" size={26} strokeWidth={1.4}/>
  </Link>
}

function RoomCard({ project }: { project: Project }) {
  return <Link className="photo-box room-card" href={'/projects/' + project.slug}>
    <Photo name={project.image} sizes="(max-width: 680px) 90vw, 540px"/>
    <h3>{project.name}</h3><span>{project.type} &nbsp; / &nbsp; Design concept</span>
    <ArrowUpRight className="card-arrow" size={26} strokeWidth={1.4}/>
  </Link>
}

export function Collection({ type }: { type: 'projects' | 'services' }) {
  const rooms = type === 'projects'
  const [ref, api] = useEmblaCarousel({
    loop: true, align: rooms ? 'start' : 'center', startIndex: rooms ? 0 : 2,
    duration: 32, breakpoints: { '(prefers-reduced-motion: reduce)': {duration: 0} },
  })
  return <section className={'block collection ' + type} id={type} aria-label={type} aria-roledescription="carousel">
    <div className="frame">
      <div className="section-heading">
        <div>
          <span className="label">{rooms ? 'Design concepts' : 'Our services'}</span>
          <h2>{rooms ? 'Inside the rooms' : 'Interiors, from plan to finish'}</h2>
        </div>
        <div className="section-copy">
          <p>{rooms ? 'Explore four interior concepts. Select a room to see how its lighting, materials and layout work together.' :
          'From a single piece of furniture to a complete renovation, we plan each detail around the way you use your space.'}</p>
          <Link className="text-link" href={'/' + type}>View all {type}<ArrowUpRight size={14}/></Link>
        </div>
        <div className="controls">
          <button className="circle" aria-label={rooms ? 'Previous project' : 'Previous service'} onClick={() => api?.scrollPrev()}><ArrowLeft size={16}/></button>
          <button className="circle" aria-label={rooms ? 'Next project' : 'Next service'} onClick={() => api?.scrollNext()}><ArrowRight size={16}/></button>
        </div>
      </div>
    </div>
    <div className={rooms ? 'frame' : 'bleed'}>
      <div className="viewport" ref={ref}>
        <div className="track">
          {rooms ? projects.map(project => <div className="slide" key={project.slug}><RoomCard project={project}/></div>)
          : services.map(service => <div className="slide" key={service.slug}><ServiceCard service={service}/></div>)}
        </div>
      </div>
    </div>
  </section>
}

export function ProjectGrid() {
  const [active, setActive] = useState('All')
  return <>
    <div className="filters" role="group" aria-label="Project type">
      {['All', 'Residential', 'Commercial'].map(filter => <button key={filter}
        aria-pressed={filter === active} onClick={() => setActive(filter)}>{filter}</button>)}
    </div>
    <div className="project-grid" aria-live="polite">
      {projects.filter(p => active === 'All' || p.type === active).map(p => <RoomCard key={p.slug} project={p}/>)}
    </div>
  </>
}

export function RoomDetails({ room }: {room: Project}) {
  const [active, setActive] = useState(0)
  const selection = room.points[active]
  return <section className="room-details" aria-label="Explore this room">
    <div className={'photo-box room-image ' + (room.image === 'suite' ? 'wide-room' : '')}>
      <Photo name={room.image} quality={88} sizes="(max-width: 1200px) 95vw, 1080px" preload/>
      {room.points.map(({ name, x, y }, i) =>
        <button key={name} style={{left: x+'%', top: y+'%'}} aria-pressed={active === i}
          aria-label={'Explore ' + name} onClick={() => setActive(i)}>0{i + 1}</button>)}
    </div>
    <div className="filters" role="group" aria-label="Design details">
      {room.points.map(({ name }, i) => <button key={name} aria-pressed={active === i} onClick={() => setActive(i)}>0{i+1} &nbsp; {name}</button>)}
    </div>
    <p aria-live="polite" key={active}>{selection.text}</p>
  </section>
}
