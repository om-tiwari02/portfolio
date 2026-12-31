import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = ['Home', 'Projects', 'Skills', 'Education', 'Journey', 'Gallery']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')

  useEffect(() => {
    function updateSection() {
      const current = links.filter(link =>
        (document.getElementById(link.toLowerCase())?.getBoundingClientRect().top ?? Infinity) <= 125
      )
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'Contact' : current.at(-1) ?? 'Home')
    }
    updateSection()
    window.addEventListener('scroll', updateSection, { passive: true })
    return () => window.removeEventListener('scroll', updateSection)
  }, [])

  return (
    <header onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <div className="reading-progress" aria-hidden="true" />
      <div className="wrap topbar">
        <a href="#home" className="logo" aria-label="Om Tiwari home" onClick={() => setOpen(false)}>OT<span>.</span></a>
        <button className="menu" type="button" aria-controls="navigation" aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? 'open' : ''} aria-label="Main">
          {links.map(link => (
            <a key={link} href={'#' + link.toLowerCase()} aria-current={active === link ? 'location' : undefined}
              onClick={() => setOpen(false)}>{link}</a>
          ))}
        </nav>
        <a className="button contact-link" href="#contact" aria-current={active === 'Contact' ? 'location' : undefined}
          onClick={() => setOpen(false)}>
          Contact <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  )
}
