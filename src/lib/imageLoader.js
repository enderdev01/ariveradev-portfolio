// "/portfolio/x.png" at 640 -> "/_img/portfolio/x.png-640.webp", written by scripts/build-images.mjs.
export default function imageLoader({ src, width }) {
  return `/_img${src}-${width}.webp`;
}
