import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { impactMetrics } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'

export function Impact() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="border-b border-paper-300 bg-paper-100"
    >
      <h2 id="impact-heading" className="sr-only">
        Selected Impact — select a metric to view employer attribution
      </h2>
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          <div className="on-dark flex flex-col justify-between bg-ink-950 p-6 text-white sm:col-span-2 sm:p-7 lg:col-span-1">
            <div>
              <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-teal-300 uppercase">
                Selected Impact
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-200">
                Verified outcomes across product, payments and operations.
              </p>
            </div>
            <p className="mt-4 font-mono text-[10px] leading-relaxed text-ink-400">
              Select any metric to view its role &amp; employer attribution.
            </p>
          </div>

          {impactMetrics.map((metric, index) => {
            const isOpen = openIndex === index
            return (
              <Reveal
                key={metric.label}
                delay={index * 0.05}
                className="border-t border-paper-300 sm:border-l lg:border-t-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls="impact-attribution-panel"
                  className={`group flex h-full min-h-11 w-full flex-col justify-between p-6 text-left transition-colors sm:p-7 ${
                    isOpen ? 'bg-white' : 'hover:bg-paper-50'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-2">
                    <span className="font-display text-4xl leading-none font-medium tracking-tight text-slate-900 tabular sm:text-[2.65rem]">
                      {metric.value}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={`mt-1 size-4 shrink-0 text-teal-700 transition-transform motion-reduce:transition-none ${
                        isOpen ? 'rotate-45' : 'group-hover:scale-110'
                      }`}
                    />
                  </div>
                  <div className="mt-5">
                    <span className="block text-sm leading-snug font-medium text-slate-900">
                      {metric.label}
                    </span>
                    <span className="mt-2 block font-mono text-[10px] tracking-wide text-teal-700">
                      {metric.employer}
                    </span>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>

        <AnimatePresence initial={false}>
          {openIndex !== null ? (
            <motion.div
              id="impact-attribution-panel"
              role="region"
              aria-label="Metric attribution"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-paper-300 bg-white"
            >
              <div className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-8">
                <div className="shrink-0 sm:w-64">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-teal-700 uppercase">
                    {impactMetrics[openIndex].value} · {impactMetrics[openIndex].employer}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">
                    {impactMetrics[openIndex].role}
                  </p>
                </div>
                <p className="max-w-3xl text-sm leading-relaxed text-slate-700">
                  {impactMetrics[openIndex].detail}
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  )
}
