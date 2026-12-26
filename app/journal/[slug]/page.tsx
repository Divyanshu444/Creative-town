import { notFound } from 'next/navigation'
import { articles } from '@/lib/journal'
import { services } from '@/lib/services'
import { pageMeta, url } from '@/lib/seo'
import { PageHeading, TextLink } from '@/components/Shared'
import Photo from '@/components/Photo'

type Route = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => articles.map(({slug}) => ({slug}))

async function findArticle({ params }: Route) {
  const { slug } = await params
  return articles.find(a => a.slug === slug) ?? notFound()
}

export async function generateMetadata(route: Route) {
  const article = await findArticle(route)
  return pageMeta(article.name, article.intro, '/journal/' + article.slug, article.image, true)
}

export default async function ArticlePage(route: Route) {
  const article = await findArticle(route)
  const service = services.find(s => s.slug === article.service)!
  const data = {
    '@context': 'https://schema.org', '@type': 'Article', headline: article.name, description: article.intro,
    author: { '@id': url('/#studio') }, image: url('/images/' + article.image + '.webp'),
    mainEntityOfPage: url('/journal/' + article.slug),
  }
  return <article className="frame subpage article">
    <PageHeading label={'Journal / ' + article.category} back="/journal" title={article.name} intro={article.intro}/>
    <div className="feature-photo photo-box"><Photo name={article.image} preload quality={88}/></div>
    <div className="reading">{article.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
      <TextLink href={'/services/' + service.slug}>Explore {service.name.toLowerCase()}</TextLink>
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}/>
  </article>
}
