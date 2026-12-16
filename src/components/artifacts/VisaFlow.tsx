import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { VISA_FLOW_NOTICE, type VisaFlowStage } from '../../data/portfolio'
import { ArtifactFrame } from './ArtifactFrame'

export function VisaFlow({ stages }: { stages: VisaFlowStage[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()
  const activeStage = stages[activeIndex]

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % stages.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + stages.length) % stages.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = stages.length - 1

    if (next !== null) {
      event.preventDefault()
      setActiveIndex(next)
      tabRefs.current[next]?.focus()
    }
  }

  return (
    <ArtifactFrame
      label="Interactive delivery flow"
      meta="6 stages · Click or use arrow keys"
      notice={VISA_FLOW_NOTICE}
    >
      <div
        role="tablist"
        aria-label="Visa+ sanitized delivery stages"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {stages.map((stage, index) => {
          const selected = index === activeIndex
          return (
            <div key={stage.label} className="relative">
              <button
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                type="button"
                role="tab"
                id={`visa-stage-tab-${index}`}
                aria-selected={selected}
                aria-controls={`visa-stage-panel-${index}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`flex min-h-11 h-full w-full flex-col justify-between border p-2.5 text-left transition-colors ${
                  selected
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-paper-300 bg-paper-100 text-slate-800 hover:border-teal-700/50 hover:bg-white'
                }`}
              >
                <span
                  className={`font-mono text-[9px] tabular ${selected ? 'text-teal-200' : 'text-teal-700'}`}
                >
                  0{index + 1}
                </span>
                <span className="mt-2 text-xs leading-snug font-semibold">{stage.label}</span>
              </button>
              {index < stages.length - 1 ? (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute top-1/2 -right-2.5 z-10 hidden size-3 -translate-y-1/2 text-teal-700 lg:block"
                />
              ) : null}
            </div>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`visa-stage-panel-${activeIndex}`}
        aria-labelledby={`visa-stage-tab-${activeIndex}`}
        tabIndex={0}
        className="mt-4 border-l-2 border-teal-700 bg-paper-100 px-4 py-3.5"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeStage.label}
            initial={reduceMotion ? false : { opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -6 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.22 }}
          >
            <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-teal-700 uppercase">
              Stage {activeIndex + 1} · My contribution
            </p>
            <h4 className="mt-1 font-display text-lg font-medium text-slate-900">
              {activeStage.label}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-800">
              {activeStage.contribution}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </ArtifactFrame>
  )
}
