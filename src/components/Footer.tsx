import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { email, SocialLinks } from './SocialLinks'
import Montage from './Montage'

export default function Footer() {
  return (
    <footer id="contact">
      <Montage />
      <div className="marquee" aria-hidden="true">
        {[0, 1].map(i => <em key={i}>Om Tiwari ✳ Full-stack developer ✳ AI builder ✳&nbsp;</em>)}
      </div>
      <div className="wrap block-section">
        <div className="section-heading">
          <h2>Get in <em>touch</em></h2>
          <SocialLinks />
        </div>
        <a className="email" href={'mailto:' + email}>{email} <ArrowUpRight aria-hidden="true" /></a>
        <div className="bottom-bar">
          <p>© {new Date().getFullYear()} Om Tiwari</p>
          <a className="text-link" href="#home">Back to top <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  )
}
