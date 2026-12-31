import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

export function usePortfolioMotion(loading: boolean) {
  useLayoutEffect(() => {
    if (loading) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const scroll = new Lenis({ autoRaf: true, lerp: 0.105 })
      scroll.on('scroll', ScrollTrigger.update)
      const entrance = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } })
      entrance.from('.intro h1', { y: 60, opacity: 0 })
        .from('.portrait', { scale: 0.83, opacity: 0, rotation: -8 }, 0)
        .from('.intro > :not(h1), .scroll-cue', {
          y: 24, opacity: 0, filter: 'blur(10px)', stagger: 0.08,
        }, 0.18)

      gsap.to('.hero-stage .montage', {
        yPercent: 24, ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.portrait svg', {
        rotation: 105, ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 0.6 },
      })

      const targets = '.section-heading, .featured article, .other-project, .other-heading, .split h2, dl > div, #education > div, .stats > div, .email'
      gsap.set(targets, { opacity: 0, y: 32 })
      ScrollTrigger.batch(targets, {
        start: 'top 99%',
        batchMax: 4,
        once: true,
        onEnter: items => gsap.to(items, {
          opacity: 1, y: 0, duration: 0.78, ease: 'power3.out', stagger: 0.075,
          clearProps: 'transform,opacity',
        }),
      })

      gsap.to('.reading-progress', {
        scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true },
      })
      return () => scroll.destroy()
    })

    media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const cleanup = Array.from(document.querySelectorAll<HTMLElement>('.preview, .portrait-frame')).map(el => {
        const tiltX = gsap.quickTo(el, 'rotationX', { duration: 0.45, ease: 'power3.out' })
        const tiltY = gsap.quickTo(el, 'rotationY', { duration: 0.45, ease: 'power3.out' })
        function tilt(event: PointerEvent) {
          const rect = el.getBoundingClientRect()
          tiltX((0.5 - (event.clientY - rect.top) / rect.height) * 12)
          tiltY(((event.clientX - rect.left) / rect.width - 0.5) * 12)
        }
        function reset() { tiltX(0); tiltY(0) }
        el.addEventListener('pointermove', tilt)
        el.addEventListener('pointerleave', reset)
        return () => {
          el.removeEventListener('pointermove', tilt)
          el.removeEventListener('pointerleave', reset)
        }
      })
      return () => cleanup.forEach(remove => remove())
    })
    return () => media.revert()
  }, [loading])
}
