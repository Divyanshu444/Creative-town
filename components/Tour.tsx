'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react'
import { projects } from '@/lib/projects'
import Photo from './Photo'

const scenes = [projects[3], projects[0], projects[2], projects[1]]

export default function Tour() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [opened, setOpened] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [index, setIndex] = useState(0)
  const scene = scenes[index]
  function step(by: number) {
    setIndex(i => (i + by + scenes.length) % scenes.length)
  }
  function start() {
    setIndex(0)
    setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    setOpened(true)
    dialog.current?.showModal()
  }
  return <section id="tour" className="tour photo-box" aria-label="Interior tour">
    <Photo name="suite" quality={88}/>
    <button className="play" aria-label="Play room tour" onClick={start}><Play fill="currentColor" strokeWidth={0}/></button>
    <dialog ref={dialog} className="tour-dialog" aria-label="Room tour" onClose={() => setOpened(false)}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}>
      {opened && <>
        <div className="tour-photos">{scenes.map((s, i) =>
          <div className={i === index ? 'current' : ''} key={s.slug} aria-hidden={i !== index}><Photo name={s.image} quality={88}/></div>)}
        </div>
        <button className="circle tour-close" aria-label="Close room tour" onClick={() => dialog.current?.close()}><X size={22}/></button>
        <div className="tour-inner">
          <div className="frame">
            <div className="caption" key={scene.slug}>
              <span className="label">Design concepts &nbsp; 0{index+1} / 04</span>
              <h2>{scene.name}</h2>
              <Link className="text-link" href={'/projects/' + scene.slug} onClick={() => dialog.current?.close()}>Explore room <ArrowUpRight size={16}/></Link>
            </div>
            <div className="controls">
              <button className="circle" aria-label="Previous room" onClick={() => step(-1)}><ArrowLeft size={20}/></button>
              <button className="circle" aria-label={playing ? 'Pause tour' : 'Resume tour'} onClick={() => setPlaying(!playing)}>
                {playing ? <Pause size={18}/> : <Play size={18}/>}
              </button>
              <button className="circle" aria-label="Next room" onClick={() => step(1)}><ArrowRight size={20}/></button>
            </div>
            <div className="progress" key={index} style={{animationPlayState: playing ? 'running' : 'paused'}} onAnimationEnd={() => step(1)}/>
          </div>
        </div>
      </>}
    </dialog>
  </section>
}
