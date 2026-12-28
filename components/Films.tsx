'use client'

import { useRef, useState, type Ref } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from 'lucide-react'
import { films, type Film } from '@/lib/films'

function FilmCard({ film, play }: { film: Film, play: () => void }) {
  return <button type="button" className={'photo-box film-card' + (film.wide ? ' feature-film' : '')}
    aria-label={'Play ' + film.name + ', ' + film.seconds + ' seconds'} aria-haspopup="dialog" onClick={play}>
    <Image className={'photo ' + (film.coverClass ?? '')} src={'/work/' + film.slug + '.webp'} alt="" fill unoptimized
      draggable={false} loading={film.wide ? 'eager' : 'lazy'} fetchPriority={film.wide ? 'high' : 'auto'}/>
    <span className="play"><Play size={20} strokeWidth={0} fill="currentColor"/></span>
    <span className="film-caption">
      <span className="film-name">{film.name}</span>
      <span className="film-length">0:{String(film.seconds).padStart(2, '0')}</span>
    </span>
  </button>
}

function Player({ film }: { film: Film }) {
  const [failed, setFailed] = useState(false)
  const src = '/work/' + film.slug + '.mp4'
  return <div className="film-screen">
    {failed ? <p role="alert">This film couldn’t play. <a href={src}>Open the video file</a></p>
      : <video src={src} poster={'/work/' + film.slug + '.webp'} autoPlay muted playsInline controls
        aria-label={film.name + ' · Silent video'} aria-describedby="film-description" onError={() => setFailed(true)}/>}
  </div>
}

export default function Films({ viewportRef }: { viewportRef?: Ref<HTMLDivElement> }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState<number | null>(null)
  const selected = current === null ? null : films[current]

  function play(index: number) {
    setCurrent(index)
    dialog.current?.showModal()
  }

  function step(by: number) {
    setCurrent(i => i === null ? null : (i + by + films.length) % films.length)
  }

  return <>
    {viewportRef ? <div className="viewport" ref={viewportRef}>
      <div className="track">
        {films.map((film, i) => !film.wide && <div className="slide" key={film.slug}>
          <FilmCard film={film} play={() => play(i)}/>
        </div>)}
      </div>
    </div> : <div className="film-grid">
      {films.map((film, i) => <FilmCard film={film} key={film.slug} play={() => play(i)}/>)}
    </div>}
    <dialog ref={dialog} className={'film-dialog' + (selected?.wide ? ' wide-film' : '')}
      aria-label="Client project films" onClose={() => setCurrent(null)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}
      onKeyDown={e => {
        if (e.target instanceof HTMLVideoElement) return
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}>
      <button className="circle film-close" aria-label="Close film" onClick={() => dialog.current?.close()}><X size={20}/></button>
      {selected && current !== null && <div className="film-layout">
        <Player key={selected.slug} film={selected}/>
        <div className="film-info">
          <div aria-live="polite" aria-atomic="true">
            <span className="label">{selected.type} &nbsp; · &nbsp; Film {current + 1} of {films.length}</span>
            <h2>{selected.name}</h2>
            <p id="film-description">{selected.description}</p>
          </div>
          <div className="film-actions">
            <Link href={'/contact?work=' + selected.slug} className="text-link" onClick={() => dialog.current?.close()}>
              Plan a similar space <ArrowUpRight size={15}/>
            </Link>
            <div className="controls">
              <button className="circle" aria-label="Previous film" onClick={() => step(-1)}><ArrowLeft size={18}/></button>
              <button className="circle" aria-label="Next film" onClick={() => step(1)}><ArrowRight size={18}/></button>
            </div>
          </div>
        </div>
      </div>}
    </dialog>
  </>
}
