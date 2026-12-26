import Image, { getImageProps } from 'next/image'
import { images, type PhotoName } from '@/lib/studio'

export function HeroPhoto({ night = false }: {night?: boolean}) {
  const suffix = night ? '-night.webp' : '.webp'
  const common = { alt: night ? '' : 'Oak panelling and a linen sofa beside a tall ficus', sizes: '100vw', quality: 88, fill: true }
  const { props: desktop } = getImageProps({ ...common, src: '/images/hero' + suffix, loading: 'eager', fetchPriority: night ? 'low' : 'high' })
  const { props: mobile } = getImageProps({ ...common, src: '/images/mobile' + suffix })
  return <picture>
    <source media="(max-width: 680px)" sizes={mobile.sizes} srcSet={mobile.srcSet}/>
    <img {...desktop} className={night ? 'photo night' : 'photo'} alt={common.alt}/>
  </picture>
}

export default function Photo({ name, sizes = '100vw', preload = false, quality = 78 }: {
  name: PhotoName, sizes?: string, preload?: boolean, quality?: 78 | 88
}) {
  return <Image src={'/images/' + name + '.webp'} alt={images[name]} fill sizes={sizes}
    quality={quality} preload={preload} className={'photo photo-' + name}/>
}
