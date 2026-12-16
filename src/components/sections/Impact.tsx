import { impactMetrics } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'

export function Impact() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="border-b border-paper-300 bg-paper-100"
    >
      <h2 id="impact-heading" className="sr-only">
        Selected Impact
      </h2>
      <div className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
        <div className="on-dark flex flex-col justify-between bg-ink-950 p-6 text-white sm:col-span-2 sm:p-8 lg:col-span-1 lg:p-8">
          <div>
            <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-teal-300 uppercase">
              Selected Impact
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-200">
              Verified outcomes across product, payments and operational delivery.
            </p>
          </div>
          <p className="mt-5 text-[11px] leading-relaxed text-ink-400">
            Achieved across roles at Torque 360 and Orcalo Holdings.
          </p>
        </div>

        {impactMetrics.map((metric, index) => (
          <Reveal
            key={metric.label}
            delay={index * 0.06}
            className="border-t border-paper-300 sm:border-l lg:border-t-0"
          >
            <div className="group flex h-full flex-col justify-between p-6 transition-colors hover:bg-paper-50 sm:p-7">
              <div className="flex items-start justify-between gap-2">
                <span className="font-display text-4xl leading-none font-medium tracking-tight text-slate-900 tabular sm:text-[2.75rem]">
                  {metric.value}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1.5 bg-teal-600 transition-transform group-hover:scale-125"
                />
              </div>
              <div className="mt-6">
                <p className="text-sm leading-snug font-medium text-slate-900">
                  {metric.label}
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
                  {metric.context}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
