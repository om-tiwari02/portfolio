import { ArrowUpRight, GitFork, Store } from 'lucide-react'
import yatrika from '../../images/yatrika.png'
import careNav from '../../images/carenav.png'
import mpBurst from '../../images/mp-burst.png'
import { github } from './SocialLinks'

const featured = [
  {
    name: 'Yatrika',
    category: 'Travel & safety',
    image: yatrika,
    width: 1900,
    height: 882,
    alt: 'Yatrika travel community homepage with a stone bridge over a river',
    description: 'I built a travel feed that extracts trip details from posts, an AI itinerary planner and a voice-activated SOS feature powered by Whisper.',
    tools: 'Node.js, Express.js, Groq, YOLO, CLIP, spaCy, Whisper',
    url: 'https://yatrika0-2.vercel.app/',
    repository: github + '/yatrika0.2',
  },
  {
    name: 'Cogin Care',
    category: 'Healthcare · Live as CareNav',
    repository: github + '/health',
    url: 'https://health-vert-three.vercel.app/login',
    image: careNav,
    width: 1440,
    height: 900,
    alt: 'CareNav sign-in page with patient and hospital administrator options',
    description: 'Patients can compare hospitals, estimate treatment costs and plan their care in English or Hindi. Hospital administrators have a separate sign-in option.',
  },
  {
    name: 'MP BURST',
    repository: github + '/MP-BURST-',
    category: 'Education',
    url: 'https://mp-burst.vercel.app/',
    image: mpBurst,
    width: 1440,
    height: 900,
    alt: 'MP BURST home page showing practice tests, study planning and progress tracking',
    description: 'MPPSC Prelims candidates can build practice tests from ten years of past questions, take full-length mocks and use their scores to plan what to study next.',
  },
]

const otherProjects = [
  {
    name: 'CryptoTrace',
    icon: GitFork,
    description: 'I used Etherscan data to map transactions between wallets so investigators can follow suspected fraud across the Ethereum blockchain.',
    tools: 'React, Node.js, MongoDB, Graphology, D3.js, Groq, Whisper',
    result: 'Cleared the SIH 2026 internal round',
  },
  {
    name: 'QalaKart',
    repository: github + '/qalakart',
    icon: Store,
    description: 'I built a marketplace where buyers post custom requests through Demand Drop, connect with local artists and pay through escrow.',
    tools: 'React, Express.js, MongoDB, Tailwind CSS, Groq, Razorpay',
    result: 'Runner-up at the LNCT CPL Hackathon',
  },
]

export default function Works() {
  return (
    <section id="projects" className="wrap block-section">
      <div className="section-heading">
        <h2>Featured <em>projects</em></h2>
        <a className="text-link" href={github} target="_blank" rel="noreferrer">
          View GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="featured">
        {featured.map((project, index) => (
          <article key={project.name} className={index === 0 ? 'lead-project' : undefined}>
            <a className="project-link" href={project.url} target="_blank" rel="noreferrer"
              aria-label={'Visit ' + project.name}>
              <div className="preview">
                <img src={project.image} alt={project.alt} loading="lazy"
                  width={project.width} height={project.height} />
                <span className="open-project">Visit {project.name} <ArrowUpRight size={18} /></span>
              </div>
            </a>
            <div className="project-info">
              <div className="project-heading">
                <div>
                  <p className="category">{project.category}</p>
                  <h3>{project.name}</h3>
                </div>
                <a className="text-link" href={project.url} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={18} /></a>
              </div>
              <p>{project.description}</p>
              {project.tools && <p className="tools">{project.tools}</p>}
              {project.repository && <a className="text-link repository" href={project.repository} target="_blank" rel="noreferrer">
                View repository <ArrowUpRight size={16} />
              </a>}
            </div>
          </article>
        ))}
      </div>
      <h3 className="other-heading">More projects</h3>
      {otherProjects.map(({ name, icon: Icon, description, tools, result, repository }) => (
        <article className="other-project" key={name}>
          <h4><Icon size={22} />{name}</h4>
          <div>
            <p>{description}</p>
            <p className="tools">{tools}</p>
            {repository && <a className="text-link repository" href={repository} target="_blank" rel="noreferrer">
              View repository <ArrowUpRight size={16} />
            </a>}
          </div>
          <p className="result">{result}</p>
        </article>
      ))}
    </section>
  )
}
