import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { scenes } from './Montage'

const words = ['MERN', 'Java', 'Gen AI']

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0)
  const index = Math.min(2, Math.floor(count * 3 / 100))

  useEffect(() => {
    const start = performance.now()
    let frame: number
    function tick(now: number) {
      const elapsed = now - start
      setCount(Math.min(100, Math.floor(elapsed / 27)))
      if (elapsed < 3100) frame = requestAnimationFrame(tick)
      else onComplete()
    }
    frame = requestAnimationFrame(tick)
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onComplete()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKey)
    }
  }, [onComplete])

  return (
    <div className="loader">
      <div className="loader-top">
        <span>Om Tiwari &nbsp; / &nbsp; Portfolio</span>
        <button onClick={onComplete}>Skip intro <ArrowRight size={15} /></button>
      </div>
      <div className="loader-frame" key={index} aria-hidden="true">
        <img src={scenes[index]} alt="" />
        <em>{words[index]}</em>
      </div>
      <div className="loader-bottom" aria-hidden="true">
        <span>{String(count).padStart(3, '0')}</span>
        <div><i style={{ transform: 'scaleX(' + count / 100 + ')' }} /></div>
      </div>
    </div>
  )
}
