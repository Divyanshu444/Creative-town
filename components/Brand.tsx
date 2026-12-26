import Link from 'next/link'
import { studio } from '@/lib/studio'

export function DoorMark() {
  return <svg viewBox="0 0 44 58" aria-hidden="true">
      <path fill="#ee803f" d="M0 0l26 12v32l-3-1V16L7 10v39l9-3 6 3L0 58Z"/>
      <path fill="currentColor" d="M22 10 44 0v57L18 46V15l3 1v26l16 6V9l-10 4Z"/>
    </svg>
}

export default function Brand() {
  return <Link href="/" className="brand" aria-label={studio.name + ' home'}>
    <DoorMark/>
    <span>Creative Town<small>Design Studio</small></span>
  </Link>
}
