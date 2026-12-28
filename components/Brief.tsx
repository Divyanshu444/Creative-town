'use client'

import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowUpRight, Copy } from 'lucide-react'
import { services } from '@/lib/services'
import { projects } from '@/lib/projects'
import { films } from '@/lib/films'
import { studio } from '@/lib/studio'
import { finishes, lengths } from '@/lib/table'

export default function Brief() {
  const query = useSearchParams()
  const service = services.find(s => s.slug === query.get('service'))
  const project = projects.find(p => p.slug === query.get('project'))
  const work = films.find(f => f.slug === query.get('work'))
  const inspiration = work ?? project
  const finish = finishes.find(f => f.name === query.get('finish'))
  const length = lengths.find(l => String(l) === query.get('length'))
  const notes = finish && length
    ? `I’d like to discuss a ${length} cm fluted dining table in ${finish.name.toLowerCase()}${query.get('chairs') === '2' ? ' with two chairs' : ''}. `
    : work ? 'I saw your “' + work.name + '” film and would like to discuss a similar space. '
    : project ? 'I’m interested in a space inspired by your ' + project.name.toLowerCase() + ' concept. ' : ''
  const [status, setStatus] = useState('')
  const [manualCopy, setManualCopy] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const interest = String(form.get('interest'))
    const subject = 'Consultation request · ' + interest
    const body = [
      'Hello Creative Town,', '',
      'My name is ' + String(form.get('name')).trim() + '. I would like to arrange a design consultation.',
      'Interest: ' + interest, '', String(form.get('project')).trim(), '', 'Please let me know a good time to speak.',
    ].join('\n')

    if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'copy') {
      try {
        await navigator.clipboard.writeText(body)
        setStatus('Brief copied. You can paste it into an email to ' + studio.email + '.')
      } catch {
        setManualCopy(body)
        setStatus('Select and copy the brief below.')
      }
    } else {
      setStatus('Send the draft from your email app. If it didn’t open, copy your brief and email ' + studio.email + '.')
      window.location.href = 'mailto:' + studio.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
    }
  }

  return <form className="brief" key={query.toString()} onSubmit={submit} onChange={() => { setStatus(''); setManualCopy('') }}>
    <h2>Plan a consultation</h2>
    <p>Prepare a brief for the studio. You can review it in your email app before sending.</p>
    <label>Your name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80}/></label>
    <label>What are you interested in?
      <select name="interest" defaultValue={service?.name || (inspiration?.type === 'Commercial' ? services[1].name : inspiration ? services[0].name : 'General consultation')}>
        <option>General consultation</option>
        {services.map(s => <option key={s.slug}>{s.name}</option>)}
      </select>
    </label>
    <label>Tell us about your space
      <textarea name="project" placeholder="Location, rooms, timing and what you’d like to change…" required rows={4} maxLength={900}
        defaultValue={notes}
        onInput={e => e.currentTarget.setCustomValidity(e.currentTarget.value.trim() ? '' : 'Please describe your project.')}/>
    </label>
    <div className="brief-actions">
      <button type="submit" value="email" className="button">Open email draft <ArrowUpRight size={16}/></button>
      <button type="submit" value="copy" className="text-link"><Copy size={14}/> Copy brief</button>
    </div>
    <div role="status">{status}</div>
    {manualCopy && <textarea aria-label="Your prepared brief" rows={8} readOnly value={manualCopy} onFocus={e => e.target.select()}/>}
  </form>
}
