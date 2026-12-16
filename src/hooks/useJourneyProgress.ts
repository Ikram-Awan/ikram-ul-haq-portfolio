import { useEffect, useRef, useState } from 'react'
import { journeyStages } from '../data/portfolio'

export function useJourneyProgress() {
  const [activeIndex, setActiveIndex] = useState(0)
  const progressBarRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const scrollY = window.scrollY
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll))

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`
      }

      const threshold = window.innerHeight * 0.42
      let nextIndex = 0
      for (let i = 0; i < journeyStages.length; i++) {
        const el = document.getElementById(journeyStages[i].target)
        if (el && el.getBoundingClientRect().top <= threshold) {
          nextIndex = i
        }
      }
      setActiveIndex((current) => (current === nextIndex ? current : nextIndex))
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return { activeIndex, progressBarRef }
}
