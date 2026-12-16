import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: readonly string[]) {
  const [activeSection, setActiveSection] = useState<string>('')

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const visible = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio)
          } else {
            visible.delete(entry.target.id)
          }
        }

        if (visible.size === 0) {
          if (window.scrollY < sections[0].offsetTop - window.innerHeight * 0.4) {
            setActiveSection('')
          }
          return
        }

        const ordered = sections
          .filter((section) => visible.has(section.id))
          .sort((a, b) => {
            const aTop = Math.abs(a.getBoundingClientRect().top - window.innerHeight * 0.25)
            const bTop = Math.abs(b.getBoundingClientRect().top - window.innerHeight * 0.25)
            return aTop - bTop
          })

        if (ordered[0]) {
          setActiveSection(ordered[0].id)
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [sectionIds])

  return activeSection
}
