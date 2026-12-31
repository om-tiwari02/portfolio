import { ArrowDown, Download, MapPin } from 'lucide-react'
import portrait from '../../images/om-tiwari.jpeg'
import { SocialLinks } from './SocialLinks'
import Montage from './Montage'

export default function Hero() {
  return (
    <section id="home" className="hero-stage">
      <Montage />
      <div className="hero wrap">
        <div className="intro">
          <p className="eyebrow">Hi, I’m</p>
          <h1>Om <em>Tiwari</em><span>.</span></h1>
          <h2 className="roles" aria-label="Full-stack developer, AI builder and computer science student">
            <span>Full-stack developer</span>
            <span>Generative AI builder</span>
            <span>Computer science student</span>
          </h2>
          <p className="bio">
            I study computer science at OIST Bhopal and build web apps with the MERN stack and generative AI.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">View projects <ArrowDown size={17} /></a>
            <a className="button" href="/Om-Tiwari-Resume.pdf" download>Résumé <Download size={16} /></a>
          </div>
          <div className="details">
            <SocialLinks />
            <span className="location"><MapPin size={16} /> Bhopal, India</span>
          </div>
        </div>
        <div className="portrait">
          <div className="portrait-frame">
            <img src={portrait} width="1200" height="1600" alt="Om Tiwari" />
          </div>
          <svg viewBox="0 0 500 500" aria-hidden="true">
            <defs>
              <path id="spark" d="M0 -28Q2 -2 24 0Q2 2 0 28Q-2 2 -24 0Q-2 -2 0 -28Z"/>
            </defs>
            <circle cx="250" cy="250" r="244" fill="none" stroke="currentColor" strokeOpacity=".24" />
            <use href="#spark" transform="translate(59 98) scale(1.14)" />
            <use href="#spark" transform="translate(94 55) scale(.5)" />
            <use href="#spark" transform="translate(438 406) scale(.77)" />
          </svg>
        </div>
      </div>
      <a className="scroll-cue" href="#projects">Scroll <span /></a>
    </section>
  )
}
