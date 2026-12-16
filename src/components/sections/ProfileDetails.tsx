import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'
import { education, professionalDevelopment, skillGroups } from '../../data/portfolio'

const tabs = ['Education', 'Capabilities', 'Development'] as const
type DetailTab = (typeof tabs)[number]

export function ProfileDetails() {
  const [tab, setTab] = useState<DetailTab>('Education')
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = tabs.length - 1
    if (next === null) return
    event.preventDefault()
    setTab(tabs[next])
    refs.current[next]?.focus()
  }

  return (
    <div className="mt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[9px] tracking-[0.16em] text-slate-600 uppercase">Background & toolkit</p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900">The CV, without the scroll.</h3>
        </div>
        <div role="tablist" aria-label="Professional background" className="flex flex-wrap gap-1">
          {tabs.map((label, index) => {
            const selected = tab === label
            return (
              <button
                key={label}
                ref={(element) => { refs.current[index] = element }}
                type="button"
                role="tab"
                id={`detail-tab-${label}`}
                aria-selected={selected}
                aria-controls="detail-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setTab(label)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`min-h-11 border px-3.5 font-mono text-[10px] transition-colors ${selected ? 'border-ink-950 bg-ink-950 text-white' : 'border-paper-300 text-slate-600 hover:border-slate-600 hover:text-slate-900'}`}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <div id="detail-panel" role="tabpanel" aria-labelledby={`detail-tab-${tab}`} tabIndex={0} className="mt-6 border-t border-paper-300 pt-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.22 }}
          >
            {tab === 'Education' ? (
              <div className="grid gap-8 md:grid-cols-2 md:gap-12">
                {education.map((item) => (
                  <article key={item.degree}>
                    <p className="font-mono text-[10px] text-slate-600">{item.period}</p>
                    <h4 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900">{item.degree}</h4>
                    <p className="mt-1 text-sm font-medium text-slate-700">{item.institution}</p>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600">{item.detail}</p>
                  </article>
                ))}
              </div>
            ) : null}

            {tab === 'Capabilities' ? (
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {skillGroups.map((group) => (
                  <section key={group.title} aria-label={group.title}>
                    <h4 className="font-display text-lg font-semibold text-slate-900">{group.title}</h4>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <li key={skill} className="border border-paper-300 bg-paper-100 px-2.5 py-1.5 text-[11px] text-slate-700">{skill}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : null}

            {tab === 'Development' ? (
              <ul className="grid gap-x-10 md:grid-cols-2">
                {professionalDevelopment.map((item) => (
                  <li key={item.name} className="flex items-baseline justify-between gap-5 border-b border-paper-300 py-4">
                    <span className="text-sm font-medium text-slate-800">{item.name}</span>
                    <span className="shrink-0 font-mono text-[9px] tracking-wide text-slate-600 uppercase">{item.area}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
