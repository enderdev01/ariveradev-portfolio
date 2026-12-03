import localFont from '@next/font/local'
import '../styles/globals.css'
import Analytics from '../components/Analytics'
import SmoothHashScroll from '../components/SmoothHashScroll'

// Headings: a sharp, formal mincho serif. Running text: a quiet Japanese gothic.
// Self-hosted latin subsets (SIL OFL, licenses in src/fonts): the Google loader
// fetched all 729 Japanese subset files on every build, and builds failed when
// one fetch did. The site copy is Spanish, so latin covers every glyph it uses.
const shipporiMincho = localFont({
  src: [
    { path: '../fonts/shippori-mincho-latin-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/shippori-mincho-latin-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/shippori-mincho-latin-700.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

const zenKakuGothic = localFont({
  src: [
    { path: '../fonts/zen-kaku-gothic-new-latin-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/zen-kaku-gothic-new-latin-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/zen-kaku-gothic-new-latin-700.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  adjustFontFallback: 'Arial',
})

export default function App({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-display: ${shipporiMincho.style.fontFamily};
          --font-sans: ${zenKakuGothic.style.fontFamily};
        }
      `}</style>
      <SmoothHashScroll />
      <Component {...pageProps} />
      <Analytics />
    </>
  )
}
