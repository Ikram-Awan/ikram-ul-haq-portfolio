import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { impactMetrics } from '../../data/portfolio'

export function Impact() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()

  return (
    <section id="impact" aria-labelledby="impact-heading" className="border-b border-paper-300 bg-paper-100">
      <h2 id="impact-heading" className="sr-only">Selected impact</h2>
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12 xl:px-14 2xl:px-20">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {impactMetrics.map((metric, index) => {
            const isOpen = openIndex === index
            return (
              <button
                key={metric.label}
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls="impact-attribution-panel"
                className={`group min-h-40 border-b border-paper-300 p-5 text-left transition-colors sm:min-h-44 sm:p-6 lg:border-b-0 lg:border-l ${index % 2 === 1 ? 'border-l' : ''} ${index === 0 || index === 2 ? 'lg:border-l' : ''} ${isOpen ? 'bg-paper-50' : 'hover:bg-paper-50/60'}`}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="font-display text-4xl font-bold tracking-[-0.06em] text-slate-900 tabular sm:text-5xl">{metric.value}</span>
                  <Plus aria-hidden="true" className={`size-4 text-slate-600 transition-transform ${isOpen ? 'rotate-45' : 'group-hover:rotate-90'}`} />
                </span>
                <span className="mt-5 block max-w-44 text-xs leading-snug font-medium text-slate-700 sm:text-sm">{metric.label}</span>
                <span className="mt-2 block font-mono text-[9px] tracking-wide text-slate-600 uppercase">{metric.employer}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence initial={false}>
          {openIndex !== null ? (
            <motion.div
              id="impact-attribution-panel"
              role="region"
              aria-label="Impact detail"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.25 }}
              className="overflow-hidden border-t border-paper-300"
            >
              <div className="grid gap-3 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <p className="font-mono text-[10px] leading-relaxed text-slate-600 uppercase">{impactMetrics[openIndex].role}</p>
                <p className="max-w-3xl text-sm leading-relaxed text-slate-700">{impactMetrics[openIndex].detail}</p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  )
}
