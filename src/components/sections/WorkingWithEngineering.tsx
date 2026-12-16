import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronDown, Info } from 'lucide-react'
import { useRef, useState } from 'react'
import { EngineeringArtifact } from '../artifacts/EngineeringArtifacts'
import { SANITIZED_ARTIFACT_NOTICE, engineeringStages } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function WorkingWithEngineering() {
  const [activeId, setActiveId] = useState(engineeringStages[0].id)
  const [openMobileId, setOpenMobileId] = useState<string | null>(engineeringStages[0].id)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()

  const activeIndex = engineeringStages.findIndex((s) => s.id === activeId)
  const activeStage = engineeringStages[activeIndex]

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % engineeringStages.length
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + engineeringStages.length) % engineeringStages.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = engineeringStages.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      setActiveId(engineeringStages[nextIndex].id)
      tabRefs.current[nextIndex]?.focus()
    } else if (event.key === 'Tab' && !event.shiftKey) {
      document.getElementById(`eng-panel-${activeStage.id}`)?.focus()
    }
  }

  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="on-dark grid-dark relative overflow-hidden border-y border-white/10 bg-ink-950 py-20 text-white sm:py-24 lg:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="02"
          eyebrow="Working with Engineering"
          id="engineering-heading"
          tone="dark"
          title={
            <>
              Translating business intent into technical clarity,{' '}
              <em className="text-teal-300 italic">testable behaviour</em> and coordinated delivery.
            </>
          }
          description="Explore five practical collaboration points — from API dependencies and system behaviour to QA alignment and release readiness."
        />

        <div className="mt-12 hidden gap-10 lg:mt-16 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <div
                role="tablist"
                aria-orientation="vertical"
                aria-label="Engineering collaboration stages"
                className="flex flex-col border-t border-white/10"
              >
                {engineeringStages.map((stage, index) => {
                  const selected = stage.id === activeId
                  return (
                    <button
                      key={stage.id}
                      ref={(el) => {
                        tabRefs.current[index] = el
                      }}
                      type="button"
                      role="tab"
                      id={`eng-tab-${stage.id}`}
                      aria-selected={selected}
                      aria-controls={`eng-panel-${stage.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveId(stage.id)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                      className={`group flex min-h-11 items-start gap-3.5 border-b px-3 py-4 text-left transition-colors ${
                        selected
                          ? 'border-teal-300/40 bg-teal-300/[0.07]'
                          : 'border-white/10 hover:bg-white/[0.03]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 font-mono text-[10px] tabular ${selected ? 'text-teal-300' : 'text-ink-400'}`}
                      >
                        0{index + 1}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`block text-sm leading-snug font-semibold transition-colors ${
                            selected ? 'text-teal-200' : 'text-ink-200 group-hover:text-white'
                          }`}
                        >
                          {stage.title}
                        </span>
                        <span className="mt-1 block font-mono text-[9px] tracking-[0.12em] text-ink-400 uppercase">
                          {stage.artifactLabel}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className={`mt-1 size-3.5 shrink-0 transition-all ${
                          selected ? 'translate-x-0 text-teal-300 opacity-100' : '-translate-x-1 text-ink-400 opacity-0'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div
              role="tabpanel"
              id={`eng-panel-${activeStage.id}`}
              aria-labelledby={`eng-tab-${activeStage.id}`}
              tabIndex={0}
              className="rounded-sm"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeStage.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-5">
                    <h3 className="font-display text-2xl font-medium text-white">
                      {activeStage.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-200">
                      {activeStage.summary}
                    </p>
                    <p className="mt-3 max-w-2xl border-l-2 border-teal-400/70 pl-3.5 text-sm leading-relaxed text-ink-300">
                      <strong className="font-semibold text-teal-200">My contribution:</strong>{' '}
                      {activeStage.contribution}
                    </p>
                  </div>
                  <EngineeringArtifact
                    artifact={activeStage.artifact}
                    label={activeStage.artifactLabel}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 lg:hidden">
          {engineeringStages.map((stage, index) => {
            const isOpen = openMobileId === stage.id
            const headerId = `eng-mobile-header-${stage.id}`
            const panelId = `eng-mobile-panel-${stage.id}`
            return (
              <div key={stage.id} className="border-b border-white/10">
                <h3>
                  <button
                    type="button"
                    id={headerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenMobileId(isOpen ? null : stage.id)}
                    className="flex min-h-11 w-full items-center gap-3 py-4 text-left"
                  >
                    <span className="font-mono text-[10px] text-teal-300 tabular">0{index + 1}</span>
                    <span className="flex-1 text-base font-semibold text-white">{stage.title}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-4 shrink-0 text-teal-300 transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={headerId}
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0.01 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6">
                        <p className="text-sm leading-relaxed text-ink-200">{stage.summary}</p>
                        <p className="mt-3 border-l-2 border-teal-400/70 pl-3.5 text-sm leading-relaxed text-ink-300">
                          <strong className="font-semibold text-teal-200">My contribution:</strong>{' '}
                          {stage.contribution}
                        </p>
                        <div className="mt-5">
                          <EngineeringArtifact
                            artifact={stage.artifact}
                            label={stage.artifactLabel}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-ink-400">
          <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          {SANITIZED_ARTIFACT_NOTICE}
        </p>
      </div>
    </section>
  )
}
