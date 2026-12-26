'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Box, Check, X } from 'lucide-react'
import Link from 'next/link'
import { finishes, lengths } from '@/lib/table'
import { DoorMark } from './Brand'

function Preparing() {
  return <div className="loading-model" role="status"><DoorMark/>Preparing 3D view…</div>
}

const TableModel = dynamic(() => import('./TableModel'), {ssr: false, loading: Preparing})

export default function TableViewer({ inline = false }: { inline?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const [finish, setFinish] = useState(finishes[0])
  const [length, setLength] = useState(200)
  const [seating, setSeating] = useState(false)

  useEffect(() => {
    if (!inline) return
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setActive(true)
        observer.disconnect()
      }
    }, { rootMargin: '420px 0px' })
    observer.observe(stage.current!)
    return () => observer.disconnect()
  }, [inline])

  const design = <div className="table-layout">
    {!inline && <button className="close-table" aria-label="Close table designer" onClick={() => dialog.current?.close()}><X/></button>}
    <div className="stage" ref={stage}>
      {active ? <TableModel colour={finish.colour} length={length} seating={seating} onSeating={() => setSeating(!seating)}/> : <Preparing/>}
    </div>
    <div className="table-options">
      <span className="label">3D furniture studio</span>
      <h2>The fluted table</h2>
      <p>Turn the table to see the grain. Try a finish, change the length and pull up a pair of chairs.</p>
      <fieldset>
        <legend>Finish <span>{finish.name}</span></legend>
        {finishes.map(f => <button key={f.name} aria-pressed={finish === f} aria-label={f.name} title={f.name}
          className="swatch" style={{backgroundColor: f.colour}} onClick={() => setFinish(f)}>
            {finish === f && <Check size={17} strokeWidth={2.2} aria-hidden="true"/>}
        </button>)}
      </fieldset>
      <fieldset className="lengths">
        <legend>Table length</legend>
        {lengths.map(l => <button key={l} aria-pressed={length === l} onClick={() => setLength(l)}>{l} cm</button>)}
      </fieldset>
      <Link className="button" href={'/contact?service=furniture&finish=' + encodeURIComponent(finish.name) + '&length=' + length + (seating ? '&chairs=2' : '')}
        onClick={() => dialog.current?.close()}>Add to my brief <ArrowUpRight size={16}/></Link>
    </div>
  </div>

  if (inline) return <section className="furniture" id="furniture" aria-label="3D furniture studio">
    <div className="frame">{design}</div>
  </section>

  return <>
    <button className="text-link view-table" aria-haspopup="dialog" onClick={() => {
      setActive(true)
      dialog.current?.showModal()
    }}><Box size={16}/>View table in 3D</button>
    <dialog aria-label="Design a dining table" ref={dialog} className="table-dialog"
      onClose={() => setActive(false)} onClick={e => {if(e.target === dialog.current) dialog.current?.close()}}>
      {design}
    </dialog>
  </>
}
