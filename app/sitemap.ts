import type { MetadataRoute } from 'next'
import { navigation } from '@/lib/studio'
import { services } from '@/lib/services'
import { projects } from '@/lib/projects'
import { articles } from '@/lib/journal'
import { url } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navigation.map(([, path]) => path),
    ...services.map(s => '/services/' + s.slug),
    ...projects.map(p => '/projects/' + p.slug),
    ...articles.map(a => '/journal/' + a.slug),
  ].map(path => ({ url: url(path) }))
}
