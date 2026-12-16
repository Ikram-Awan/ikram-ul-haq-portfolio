import { useEffect, useRef, useState } from 'react'

const SECTION_STAGE_ORDER: Array<{ sectionId: string; stageIndex: number }> = [
  { sectionId: 'top', stageIndex: 0 },
  { sectionId: 'about', stageIndex: 1 },
  { sectionId: 'engineering', stageIndex: 2 },
  { sectionId: 'experience', stageIndex: 3 },
  { sectionId: 'case-studies', stageIndex: 4 },
  { sectionId: 'writing', stageIndex: 6 },
  { sectionId: 'outcomes', stageIndex: 5 },
  { sectionId: 'journey-recap', stageIndex: 6 },
]

export function useJourneyProgress() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [visitedStages, setVisitedStages] = useState<ReadonlySet<number>>(() => new Set([0]))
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
      for (const { sectionId, stageIndex } of SECTION_STAGE_ORDER) {
        const el = document.getElementById(sectionId)
        if (el && el.getBoundingClientRect().top <= threshold) {
          nextIndex = stageIndex
        }
      }

      setActiveIndex((current) => (current === nextIndex ? current : nextIndex))
      setVisitedStages((current) => {
        if (current.has(nextIndex)) return current
        const next = new Set(current)
        next.add(nextIndex)
        return next
      })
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

  return { activeIndex, visitedStages, progressBarRef }
}
