import { useCallback, useLayoutEffect, useState } from 'react'
import Navbar from './components/Navbar.tsx'
import Hero from './components/Hero.tsx'
import Works from './components/Works'
import Qualifications from './components/Qualifications'
import Journey from './components/Journey'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import Explorations from './components/Explorations'
import Stats from './components/Stats'
import { usePortfolioMotion } from './motion'
import './motion.css'

export default function App() {
  const [loading, setLoading] = useState(() =>
    (!window.location.hash || window.location.hash === '#home') &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const finishIntro = useCallback(() => setLoading(false), [])
  usePortfolioMotion(loading)

  useLayoutEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      {loading && <LoadingScreen onComplete={finishIntro} />}
      <div className={loading ? 'site waiting' : 'site'}>
        <Navbar />
        <main>
          <Hero />
          <Works />
          <Qualifications />
          <Journey />
          <Explorations />
          <Stats />
        </main>
        <Footer />
      </div>
    </>
  )
}
