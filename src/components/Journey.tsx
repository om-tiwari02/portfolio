import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Linkedin, Maximize2, SquareKanban, Trophy, X } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { linkedin } from './SocialLinks'
import techdigi from '../../images/techdigi.jpg'
import java from '../../images/java-dsa.jpeg'
import innovx from '../../images/innovx.jpeg'
import cpl from '../../images/cpl-certificate.jpeg'
import cii from '../../images/cii-letter.png'
import ai from '../../images/project-ai.jpeg'
import isro from '../../images/isro.png'
import safeClick from '../../images/safe-click.png'
import techHack from '../../images/techhack.png'
import sprint from '../../images/techsprint.png'
import samsung from '../../images/samsung.png'
import nptel from '../../images/nptel.png'
import re from '../../images/re.jpeg'
import sak from '../../images/sak.jpeg'
import bgi from '../../images/bgi.jpeg'
import './journey.css'

const filters = ['All', 'Experience', 'Hackathons', 'Achievements', 'Certifications', 'LinkedIn posts'] as const
type Filter = typeof filters[number]
type Entry = {
  title: string
  date?: string
  detail: string
  group: Exclude<Filter, 'All' | 'Achievements' | 'LinkedIn posts'>
  result?: string
  image?: string
  post?: string
  rotation?: 90 | -90
}

const entries: Entry[] = [
  { title: 'Smart India Hackathon', date: '2026', group: 'Hackathons', result: 'Internal round cleared',
    detail: 'Built CryptoTrace to show how funds move between Ethereum wallets.' , },
  { title: 'INNOVX', date: '2026', group: 'Hackathons', result: 'Round 2 marketplace prototype',
    detail: 'Showcased QalaKart with artwork and handmade products from local creators.', image: innovx },
  { title: 'Bharatiya Antariksh Hackathon', date: '2026', group: 'Hackathons',
    image: isro, detail: 'Submitted an idea for the national space technology hackathon presented by ISRO and powered by Hack2skill.'
  , post: 'https://lnkd.in/p/diUnM-D9' },
  { title: 'Introduction to Machine Learning', date: 'Jul–Oct 2026', group: 'Certifications',
    image: nptel, detail: 'Completed the 12-week NPTEL course from IIT Madras.' , post: 'https://lnkd.in/p/dWwt4a6R' },
  { title: 'Safe Click Hackathon 2.0', date: '8 Jul 2026', image: safeClick, group: 'Hackathons',
    detail: 'Received a participation certificate for the cybersecurity challenge organised by RNTU with Madhya Pradesh Police.' , post: 'https://lnkd.in/p/dB_e8d9M'},
  { title: 'Project to Product with AI', date: '21 Jun 2026', image: ai, rotation: 90, group: 'Certifications',
    detail: 'Received a certificate of appreciation from SCALIVE and ML Bhopal.' , post: 'https://lnkd.in/p/ddcdQy7f' },
  { title: 'Coding Premier League', date: '13 Jun 2026', group: 'Hackathons', result: 'Runner-up',
    detail: 'Our team placed second at LNCT Bhopal with QalaKart, a marketplace for local artists.',
    image: cpl, post: 'https://lnkd.in/p/d4WZk2a4' },
  { title: 'BGI Hackathon · Vision 2047', date: 'May 2026', group: 'Hackathons', result: 'Finalist',
    detail: 'Reached the finals in the Mobile & Next-Gen App Innovation track at Bansal Group of Institutes.' , post: 'https://lnkd.in/p/dBSs7aUd' ,  image: bgi },
  { title: 'Oriental TechHack 2.0', date: '30 Apr 2026', image: techHack, rotation: -90, group: 'Hackathons',
    detail: 'Participated in the national-level hackathon at OIST Bhopal.', post: 'https://lnkd.in/p/d9we8n2k' },
  { title: 'Java, Data Structures & Algorithms', date: 'Aug 2025 – Apr 2026', group: 'Certifications',
    detail: 'Completed the Sheryians Coding School bootcamp and earned a certificate of excellence.', image: java },
  { title: 'Java application development', date: '12–21 Jan 2026', group: 'Experience',
    detail: 'Completed a 60-hour internship with TECHDIGI Software at OIST Bhopal.',
    image: techdigi, post: 'https://lnkd.in/p/dUjhmgat' },
  { title: 'Java course', date: 'Jan 2026', group: 'Certifications', detail: 'Saksham Digital Technology' , image: sak ,  },
  { title: 'GDG TechSprint', date: '2025', image: sprint, group: 'Hackathons',
    detail: 'Participated in the Google Developer Group hackathon at OIST.' , post: 'https://lnkd.in/p/db4SnQUG' },
  { title: 'Samsung Solve for Tomorrow', date: 'Jun 2025', group: 'Certifications', image: samsung, detail: 'Participated in the 2025 design thinking challenge.'
    , post: 'https://lnkd.in/p/dzhkiHQw'
   },
  { title: 'Royal Enfield training', date: 'May 2025', group: 'Certifications', detail: 'Royal Enfield' , image: re },
  { title: 'CII Madhya Pradesh AI Hub', group: 'Experience' ,
    detail: 'Developed and presented a handmade goods marketplace prototype through the industry–academia initiative at OIST.',
    image: cii, post: 'https://lnkd.in/p/dhGkYpv6' },
]

export default function Journey() {
  const [filter, setFilter] = useState<Filter>('All')
  const viewer = useRef<HTMLDialogElement>(null)
  const [expanded, setExpanded] = useState<Entry | null>(null)
  const list = useRef<HTMLDivElement>(null)
  const visible = entries.filter(item => filter === 'All' || item.group === filter ||
    (filter === 'Certifications' && item.image && item.image !== innovx) ||
    (filter === 'Achievements' && item.result) || (filter === 'LinkedIn posts' && item.post))

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.journey-progress', { scaleY: 0 }, { scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: list.current, start: 'top 65%', end: 'bottom 65%', scrub: true } })
      list.current?.querySelectorAll('li').forEach(row => {
        gsap.from(row, { opacity: 0, y: 16, duration: 0.5, ease: 'power2.out',
          scrollTrigger: { trigger: row, start: 'top 98%', once: true } })
      })
    }, list)
    ScrollTrigger.refresh()
    return () => media.revert()
  }, [filter])

  function select(next: Filter) {
    if (next === filter) return
    setFilter(next)
    document.getElementById('journey')?.scrollIntoView({ behavior: 'instant' })
  }

  return (
    <section id="journey" className="wrap block-section split">
      <div className="journey-menu">
        <h2>My <em>journey</em></h2>
        <div className="journey-filters" role="group" aria-label="Filter timeline">
          {filters.map(label => <button key={label} aria-pressed={label === filter}
            onClick={() => select(label)}>{label}</button>)}
        </div>
        <a className="text-link" href={linkedin} target="_blank" rel="noreferrer">View LinkedIn <ArrowUpRight size={16} /></a>
      </div>
      <div ref={list} className="journey-list">
        <span className="journey-progress" aria-hidden="true" />
        <ol aria-label={filter + ' milestones'}>
        {visible.map(item => (
          <li key={item.title}>
            <div className="journey-meta">
              <span>{item.date || item.group}</span>
              {item.result && <strong><Trophy size={14} />{item.result}</strong>}
            </div>
            <div className="journey-entry">
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                {item.post && <a className="text-link" href={item.post} target="_blank" rel="noreferrer">
                  <Linkedin size={14} /> LinkedIn post <ArrowUpRight size={14} />
                </a>}
              </div>
              {item.image && (
                <button className="journey-photo" aria-label={'Enlarge ' + item.title}
                  onClick={() => { setExpanded(item); viewer.current?.showModal() }}>
                  <img src={item.image} alt={item.title} loading="lazy"
                    className={item.rotation ? 'sideways' : undefined}
                    style={{ rotate: item.rotation && item.rotation + 'deg' }} />
                  <Maximize2 size={15} />
                </button>
              )}
            </div>
          </li>
        ))}
        </ol>
      </div>
      <dialog ref={viewer} aria-label={expanded?.title} data-lenis-prevent=""
        onClick={event => { if (event.target === viewer.current) viewer.current.close() }}>
        <button className="close-gallery" aria-label="Close preview" onClick={() => viewer.current?.close()}><X /></button>
        {expanded && <img src={expanded.image} alt={expanded.title}
          className={expanded.rotation ? 'sideways' : undefined}
          style={{ rotate: expanded.rotation && expanded.rotation + 'deg' }} />}
        {expanded?.post && <a className="gallery-controls text-link" href={expanded.post} target="_blank" rel="noreferrer">
          View on LinkedIn <ArrowUpRight size={16} />
        </a>}
      </dialog>
    </section>
  )
}
