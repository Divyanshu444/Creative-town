'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { HeroPhoto } from './Photo'

const highlights = [
  ['Residential design', 'residential'],
  ['Commercial design', 'commercial'],
  ['Renovation planning', 'renovation'],
]

export default function Hero() {
  const room = useRef<HTMLElement>(null)
  const range = useRef<HTMLInputElement>(null)
  const motion = useRef({ id: 0, speed: 0, position: 0 })

  useEffect(() => {
    const spring = motion.current
    return () => cancelAnimationFrame(spring.id)
  }, [])

  function show(value: number) {
    motion.current.position = value
    room.current!.style.setProperty('--evening', String(value / 100))
    const input = range.current!
    input.value = String(value)
    input.setAttribute('aria-valuetext', value <= 0 ? 'Daylight' : value >= 100 ? 'Evening' : Math.round(value) + '% evening light')
  }

  function interrupt() {
    cancelAnimationFrame(motion.current.id)
    motion.current.speed = 0
  }

  function selectLight(target: number) {
    const spring = motion.current
    cancelAnimationFrame(spring.id)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      spring.speed = 0
      show(target)
      return
    }
    // Exact critically damped solution, carrying velocity when direction changes.
    let then = performance.now()
    function frame(now: number) {
      const dt = Math.min(.06, Math.max(0, now - then) / 1000)
      then = now
      const offset = spring.position - target
      const momentum = spring.speed + 13 * offset
      const falloff = Math.exp(-13 * dt)
      spring.speed = (spring.speed - 13 * momentum * dt) * falloff
      const next = target + (offset + momentum * dt) * falloff
      if (Math.abs(next - target) < .08 && Math.abs(spring.speed) < 1) {
        spring.speed = 0
        show(target)
      } else {
        show(next)
        spring.id = requestAnimationFrame(frame)
      }
    }
    spring.id = requestAnimationFrame(frame)
  }

  return <section className="hero" ref={room} aria-label="Creative Town interiors">
    <div className="exposures">
      <HeroPhoto/>
      <HeroPhoto night/>
    </div>
    <div className="frame hero-inner">
      <h1><span>Inspired spaces</span>{' '}<span>Elevated living</span></h1>
      <div className="hero-detail">
        <p>Creative Town is an interior design studio in Varanasi. We shape homes and workspaces around natural light and everyday rituals.</p>
        <div className="light-control" role="group" aria-label="Room lighting">
          <button aria-label="Daylight" title="Daylight" onClick={() => selectLight(0)}><Sun size={19}/></button>
          <input ref={range} aria-label="Adjust room lighting" type="range" min={0} max={100} defaultValue={0}
            aria-valuetext="Daylight" onPointerDown={interrupt}
            onInput={e => {interrupt(); show(e.currentTarget.valueAsNumber)}}/>
          <button aria-label="Evening" title="Evening" onClick={() => selectLight(100)}><Moon size={18}/></button>
        </div>
      </div>
      <div className="hero-links">
        {highlights.map(([label, slug]) => <Link key={slug} href={'/services/' + slug}>
          <span>{label}</span><ArrowUpRight size={16} strokeWidth={1.6}/>
        </Link>)}
      </div>
    </div>
  </section>
}
