import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { journeyStages } from '../../data/portfolio'
import { useJourneyProgress } from '../../hooks/useJourneyProgress'

export function JourneyBar() {
  const { activeIndex, visitedStages, progressBarRef } = useJourneyProgress()
  const [mobileOpen, setMobileOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const desktopListRef = useRef<HTMLOListElement>(null)
  const mobileTriggerRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  const activeStage = journeyStages[activeIndex]
  const prevStage = activeIndex > 0 ? journeyStages[activeIndex - 1] : null
  const nextStage = activeIndex < journeyStages.length - 1 ? journeyStages[activeIndex + 1] : null

  useEffect(() => {
    if (!mobileOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        mobileTriggerRef.current?.focus()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (
        !mobileMenuRef.current?.contains(target) &&
        !mobileTriggerRef.current?.contains(target)
      ) {
        setMobileOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [mobileOpen])

  const onDesktopKeyDown = (event: React.KeyboardEvent<HTMLOListElement>) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    const links = Array.from(
      desktopListRef.current?.querySelectorAll<HTMLAnchorElement>('a[data-stage-link]') ?? [],
    )
    const currentIdx = links.findIndex((link) => link === document.activeElement)
    if (currentIdx === -1) return

    event.preventDefault()
    let nextIdx = currentIdx
    if (event.key === 'ArrowRight') nextIdx = (currentIdx + 1) % links.length
    else if (event.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + links.length) % links.length
    else if (event.key === 'Home') nextIdx = 0
    else if (event.key === 'End') nextIdx = links.length - 1
    links[nextIdx]?.focus()
  }

  return (
    <nav
      aria-label="From ambiguity to measurable outcome — journey stages"
      className="on-dark fixed inset-x-0 top-18 z-40 border-b border-white/10 bg-ink-950/95 backdrop-blur-md lg:top-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="hidden h-11 items-center gap-6 md:flex">
          <span className="hidden shrink-0 font-mono text-[9px] tracking-[0.16em] text-ink-400 uppercase lg:block">
            Ambiguity → Outcome
          </span>

          <ol
            ref={desktopListRef}
            onKeyDown={onDesktopKeyDown}
            className="flex flex-1 items-center"
            aria-label="Journey stages"
          >
            {journeyStages.map((stage, index) => {
              const isActive = index === activeIndex
              const isComplete = visitedStages.has(index) && !isActive
              return (
                <li key={stage.id} className="flex flex-1 items-center last:flex-none">
                  <a
                    href={`#${stage.target}`}
                    data-stage-link
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={`Stage ${stage.index}: ${stage.label}. ${stage.summary}`}
                    className="group flex min-h-11 items-center gap-2 rounded-sm px-1.5"
                  >
                    <span
                      className={`flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isActive
                          ? 'border-teal-300 bg-teal-300 text-ink-950'
                          : isComplete
                            ? 'border-teal-400 bg-teal-400/20 text-teal-300'
                            : 'border-ink-600 bg-ink-900 text-transparent group-hover:border-teal-300/60'
                      }`}
                    >
                      {isComplete ? (
                        <Check aria-hidden="true" className="size-2.5" strokeWidth={3} />
                      ) : (
                        <span
                          className={`size-1 rounded-full ${isActive ? 'bg-ink-950' : 'bg-ink-500 group-hover:bg-teal-300'}`}
                        />
                      )}
                    </span>
                    <span
                      className={`font-mono text-[11px] whitespace-nowrap transition-colors ${
                        isActive
                          ? 'font-semibold text-teal-300'
                          : isComplete
                            ? 'text-ink-200 group-hover:text-white'
                            : 'text-ink-400 group-hover:text-ink-200'
                      }`}
                    >
                      {stage.label}
                    </span>
                  </a>
                  {index < journeyStages.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="mx-1 h-px flex-1 bg-ink-700 sm:mx-2"
                    >
                      <span
                        className={`block h-full origin-left bg-teal-400 transition-transform duration-500 motion-reduce:transition-none ${
                          visitedStages.has(index) && visitedStages.has(index + 1) ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </span>
                  ) : null}
                </li>
              )
            })}
          </ol>

          <p
            key={activeStage.id}
            className="hidden max-w-72 shrink-0 truncate text-right text-[11px] text-ink-300 xl:block 2xl:max-w-96"
            aria-live="polite"
          >
            {activeStage.summary}
          </p>
        </div>

        <div className="flex h-11 items-center justify-between gap-2 md:hidden">
          <a
            href={prevStage ? `#${prevStage.target}` : '#top'}
            aria-disabled={!prevStage}
            tabIndex={prevStage ? 0 : -1}
            aria-label={prevStage ? `Previous stage: ${prevStage.label}` : 'Already at first stage'}
            onClick={(e) => {
              if (!prevStage) e.preventDefault()
            }}
            className={`inline-flex size-11 shrink-0 items-center justify-center rounded-md text-ink-200 transition-colors hover:text-teal-300 ${
              !prevStage ? 'pointer-events-none opacity-30' : ''
            }`}
          >
            <ChevronLeft aria-hidden="true" className="size-4.5" />
          </a>

          <button
            ref={mobileTriggerRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="journey-mobile-menu"
            className="flex min-h-11 flex-1 items-center justify-center gap-2.5 rounded-md px-2"
          >
            <span className="font-mono text-[10px] text-ink-400 tabular">
              {activeStage.index} / 07
            </span>
            <span className="text-sm font-semibold text-teal-300">{activeStage.label}</span>
            <span className="hidden font-mono text-[10px] tracking-[0.12em] text-ink-400 uppercase min-[400px]:inline">
              · Journey
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`size-3.5 text-ink-300 transition-transform motion-reduce:transition-none ${mobileOpen ? 'rotate-180' : ''}`}
            />
          </button>

          <a
            href={nextStage ? `#${nextStage.target}` : '#contact'}
            aria-label={nextStage ? `Next stage: ${nextStage.label}` : 'Go to contact'}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-ink-200 transition-colors hover:text-teal-300"
          >
            <ChevronRight aria-hidden="true" className="size-4.5" />
          </a>
        </div>
      </div>

      <div className="flex h-0.5 w-full bg-ink-800" aria-hidden="true">
        <span
          ref={progressBarRef}
          className="h-full w-full origin-left scale-x-0 bg-teal-400"
        />
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="journey-mobile-menu"
            ref={mobileMenuRef}
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.18 }}
            className="absolute inset-x-0 top-full border-b border-white/10 bg-ink-950 shadow-xl shadow-ink-950/40 md:hidden"
          >
            <ol className="mx-auto max-w-7xl px-5 py-3 sm:px-8" aria-label="Jump to journey stage">
              {journeyStages.map((stage, index) => {
                const isActive = index === activeIndex
                return (
                  <li key={stage.id}>
                    <a
                      href={`#${stage.target}`}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`flex min-h-11 items-start gap-3 rounded-md px-2 py-2.5 ${
                        isActive ? 'bg-teal-300/[0.08]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 font-mono text-[10px] tabular ${isActive ? 'text-teal-300' : 'text-ink-400'}`}
                      >
                        {stage.index}
                      </span>
                      <span>
                        <span
                          className={`block text-sm font-semibold ${isActive ? 'text-teal-300' : 'text-white'}`}
                        >
                          {stage.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-ink-300">
                          {stage.summary}
                        </span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  )
}
