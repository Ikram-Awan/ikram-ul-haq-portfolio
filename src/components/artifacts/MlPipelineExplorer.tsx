import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'
import type { MlPipelineStage, ModelComparisonRow } from '../../data/portfolio'
import { ArtifactFrame } from './ArtifactFrame'
import { ModelComparisonChart } from './ModelComparisonChart'

interface MlPipelineExplorerProps {
  stages: MlPipelineStage[]
  comparison: ModelComparisonRow[]
}

export function MlPipelineExplorer({ stages, comparison }: MlPipelineExplorerProps) {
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
    <div className="space-y-4">
      <ArtifactFrame
        label="Applied ML methodology explorer"
        meta="5 stages · Academic research"
        dark
        notice="Academic dissertation research on a public UCI proxy dataset. Not a production banking system or commercial AI deployment."
      >
        <div
          role="tablist"
          aria-label="BNPL machine-learning pipeline stages"
          className="flex flex-wrap gap-1.5"
        >
          {stages.map((stage, index) => {
            const selected = index === activeIndex
            return (
              <button
                key={stage.label}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                type="button"
                role="tab"
                id={`ml-stage-tab-${index}`}
                aria-selected={selected}
                aria-controls={`ml-stage-panel-${index}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-wide transition-colors sm:text-[11px] ${
                  selected
                    ? 'border-teal-300 bg-teal-300 text-ink-950'
                    : 'border-white/15 bg-white/[0.03] text-ink-200 hover:border-teal-300/50 hover:text-teal-200'
                }`}
              >
                <span className={`tabular ${selected ? 'text-ink-800' : 'text-teal-300'}`}>0{index + 1}</span>
                {stage.label}
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          id={`ml-stage-panel-${activeIndex}`}
          aria-labelledby={`ml-stage-tab-${activeIndex}`}
          tabIndex={0}
          className="mt-4 border-t border-white/10 pt-4"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStage.label}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.24 }}
            >
              <p className="text-sm leading-relaxed text-ink-200">{activeStage.detail}</p>
              <ul className="mt-3 space-y-2">
                {activeStage.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-xs leading-relaxed text-ink-300 sm:text-sm">
                    <span aria-hidden="true" className="mt-[0.55em] size-1 shrink-0 bg-teal-300" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </ArtifactFrame>

      <ArtifactFrame
        label="Verified model comparison"
        meta="Sealed test set · Honest vs leaky evaluation"
        notice="Source: BNPL-Vulnerability-Predictor dissertation README. The leaky CTGAN run is shown only to illustrate how data leakage inflates metrics."
      >
        <ModelComparisonChart rows={comparison} />
      </ArtifactFrame>
    </div>
  )
}
