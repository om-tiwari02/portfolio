import { Github, Linkedin, Mail } from 'lucide-react'

export const email = 'som91094@gmail.com'
export const github = 'https://github.com/om-tiwari02'
export const linkedin = 'https://www.linkedin.com/in/om-tiwari02/'

export function SocialLinks() {
  return (
    <div className="socials">
      <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
      <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
      <a href={'mailto:' + email} aria-label="Email Om"><Mail /></a>
    </div>
  )
}
