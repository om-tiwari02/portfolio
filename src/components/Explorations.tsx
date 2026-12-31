import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Linkedin, Maximize2, X } from 'lucide-react'
import { gsap } from 'gsap'
import { scenes } from './Montage'
import portrait from '../../images/profile.jpeg'
import booth from '../../images/innovx.jpeg'
import coding from '../../images/coding.jpeg'
import certificate from '../../images/java-dsa.jpeg'
import mirror from '../../images/mirror.jpeg'
import techdigi from '../../images/techdigi.jpg'
import qalakart from '../../images/qalakart.png'
import cryptoTrace from '../../images/cryptotrace.png'
import cii from '../../images/cii-ai-hub.jpg'
import cpl from '../../images/cpl-2026.jpg'

const posts = [
  { src: techdigi, title: 'TECHDIGI Java internship', url: 'https://lnkd.in/p/dUjhmgat' },
  { src: cii, title: 'CII AI Hub', url: 'https://lnkd.in/p/dhGkYpv6' },
  { src: cpl, title: 'CPL 2026 runner-up', url: 'https://lnkd.in/p/d4WZk2a4' },
]

const photos = [
  { src: booth, title: 'INNOVX showcase', ratio: '1119 / 787' },
  { src: coding, title: 'Coding session' },
  { src: certificate, title: 'Java & DSA certificate', ratio: '1440 / 1024' },
  { src: mirror, title: 'Mirror portrait' },
  { src: qalakart, title: 'QalaKart', ratio: '1906 / 897' },
  { src: cryptoTrace, title: 'CryptoTrace', ratio: '1877 / 829' },
]
const sceneTitles = ['Violet light', 'Blue waves', 'Colour folds', 'Sunrise', 'Orbit']
const images = [
  ...photos,
  ...scenes.map((src, i) => ({ src, title: sceneTitles[i] })),
  { src: portrait, title: 'Om Tiwari' },
]

export default function Explorations() {
  const gallery = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState(0)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add({
      desktop: '(min-width: 761px)',
      mobile: '(max-width: 760px)',
      reduce: '(prefers-reduced-motion: reduce)',
    }, context => {
      if (context.conditions?.reduce) return
      const desktop = context.conditions?.desktop
      const axis = desktop ? 'y' : 'x'
      const size = desktop ? 'offsetHeight' : 'offsetWidth'
      gallery.current?.querySelectorAll<HTMLElement>('.gallery-strip').forEach((track, i) => {
        const distance = () => {
          const stageSize = track.parentElement![size]
          const overflow = track[size] - stageSize
          return (i === 0 ? 1 : -1) * (Math.max(0, overflow / 2) + stageSize * 0.12)
        }
        const position = { progress: 0 }
        const move = gsap.quickSetter(track, axis, 'px')
        let travel = distance()
        const render = () => move(travel * (1 - 2 * position.progress))
        gsap.set(track, { [axis]: 0 })
        render()
        gsap.to(position, {
          progress: 1, ease: 'none', onUpdate: render,
          scrollTrigger: {
            trigger: gallery.current, start: 'top 8%', end: 'bottom bottom',
            scrub: 0.65,
            onRefresh: () => { travel = distance(); render() },
          },
        })
      })
    }, gallery)
    return () => media.revert()
  }, [])

  function open(index: number) {
    setSelected(index)
    dialog.current?.showModal()
  }
  function change(direction: number) {
    setSelected(i => (i + direction + images.length) % images.length)
  }
  function postCard(post: typeof posts[number]) {
    return (
      <a className="gallery-project post-card" href={post.url} target="_blank" rel="noreferrer"
        aria-label={'Read ' + post.title + ' on LinkedIn'}>
        <img src={post.src} alt="" loading="lazy" />
        <span><Linkedin size={16} /> {post.title} <ArrowUpRight size={16} /></span>
      </a>
    )
  }

  function photo(index: number) {
    const { src, title } = images[index]
    const ratio = photos[index]?.ratio
    return (
      <button key={src} onClick={() => open(index)} aria-label={'Enlarge ' + title}
        className={ratio ? 'gallery-project' : undefined}>
        <img src={src} style={{ aspectRatio: ratio }} alt="" loading="lazy" />
        {ratio && <span>{title} <Maximize2 size={14} /></span>}
      </button>
    )
  }

  return (
    <section ref={gallery} id="gallery" aria-label="Visual explorations">
      <div className="gallery-stage">
        <div className="gallery-strip">
          {postCard(posts[0])}
          {[0, 4, 1].map(photo)}
          {postCard(posts[1])}
          {[6, 7].map(photo)}
        </div>
        <div className="gallery-copy">
          <p className="category">Explorations</p>
          <h2>Visual <em>playground</em></h2>
          <button className="button" onClick={() => open(0)}>Open gallery <Maximize2 size={15} /></button>
        </div>
        <div className="gallery-strip">
          {[8, 9, 10, 11, 5, 3, 2].map(photo)}
          {postCard(posts[2])}
        </div>
      </div>
      <dialog ref={dialog} data-lenis-prevent="" aria-label="Image viewer"
        onKeyDown={event => {
          if (event.key === 'ArrowRight') change(1)
          if (event.key === 'ArrowLeft') change(-1)
        }}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <button className="close-gallery" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X /></button>
        <img key={selected} src={images[selected].src} alt={images[selected].title} loading="lazy" />
        <div className="gallery-controls">
          <button aria-label="Previous image" onClick={() => change(-1)}><ArrowLeft /></button>
          <span aria-live="polite">{images[selected].title} · {selected + 1} / {images.length}</span>
          <button aria-label="Next image" onClick={() => change(1)}><ArrowRight /></button>
        </div>
      </dialog>
    </section>
  )
}
