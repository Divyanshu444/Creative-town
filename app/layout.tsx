import localFont from 'next/font/local'
import { base, studioSchema } from '@/lib/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { DoorMark } from '@/components/Brand'
import './globals.css'
import './pages.css'
import './responsive.css'
import './experience.css'
import './work.css'

const display = localFont({
  src: '../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  variable: '--manrope', weight: '200 800', display: 'swap',
})
const text = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--inter', weight: '100 900', display: 'swap',
})
const signature = localFont({
  src: '../node_modules/@fontsource/mrs-saint-delafield/files/mrs-saint-delafield-latin-400-normal.woff2',
  variable: '--hand', weight: '400', display: 'swap', preload: false,
})

export const metadata = { metadataBase: base }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN" className={[display.variable, text.variable, signature.variable].join(' ')}>
    <body id="top">
      <div className="opening" aria-hidden="true"><DoorMark/></div>
      <a className="skip" href="#main">Skip to content</a>
      <Header/>
      <main id="main">{children}</main>
      <Footer/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(studioSchema) }}/>
    </body>
  </html>
}
