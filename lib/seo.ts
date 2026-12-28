import type { Metadata } from 'next'
import { studio, type PhotoName } from './studio'

const configured = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined)

export const base = new URL(configured || 'http://localhost:3000')
export const url = (path: string) => new URL(path, base).href

export function pageMeta(title: string, description: string, path: string, photo: PhotoName | `/work/${string}.webp` = 'living', article = false): Metadata {
  const fullTitle = title + ' | ' + studio.name
  const image = url(photo.startsWith('/') ? photo : '/images/' + photo + '.webp')
  return {
    title: fullTitle, description, alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: studio.name, locale: 'en_IN', type: article ? 'article' : 'website', images: [image] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  }
}

export const studioSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': url('/#studio'),
  name: studio.name, url: base.href, image: url('/images/living.webp'),
  telephone: studio.phones.map(p => '+91' + p), email: studio.email,
  address: {
    '@type': 'PostalAddress', streetAddress: studio.street, addressLocality: studio.city,
    postalCode: studio.pin, addressRegion: 'Uttar Pradesh', addressCountry: 'IN',
  },
  areaServed: studio.city,
}
