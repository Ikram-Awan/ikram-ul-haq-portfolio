import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import { experience } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'

export function Experience() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()
  const role = experience[activeIndex]

  const selectRole = (index: number) => {
    setActiveIndex(index)
    setDetailsOpen(false)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % experience.length
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + experience.length) % experience.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = experience.length - 1
    if (next === null) return
    event.preventDefault()
    selectRole(next)
    refs.current[next]?.focus()
  }

  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-y border-paper-300 bg-paper-100 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12 xl:px-14 2xl:px-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-slate-600 uppercase">02 / Experience</p>
              <h2 id="experience-heading" className="mt-5 font-display text-4xl leading-none font-bold tracking-[-0.055em] text-slate-900 sm:text-5xl">Four chapters.<br />One product journey.</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600">Select a role for the short version. Open the contributions only if you want the full detail.</p>
          </div>
        </Reveal>

        <div className="mt-12 grid border border-paper-300 bg-paper-50 lg:grid-cols-12">
          <div role="tablist" aria-label="Professional experience" className="grid grid-cols-2 border-b border-paper-300 lg:col-span-4 lg:block lg:border-r lg:border-b-0">
            {experience.map((item, index) => {
              const selected = index === activeIndex
              return (
                <button
                  key={item.company}
                  ref={(element) => { refs.current[index] = element }}
                  type="button"
                  role="tab"
                  id={`experience-tab-${index}`}
                  aria-selected={selected}
                  aria-controls="experience-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectRole(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`group min-h-28 border-paper-300 p-4 text-left transition-colors sm:p-5 lg:flex lg:min-h-24 lg:w-full lg:items-center lg:gap-4 lg:border-b ${index % 2 === 0 ? 'border-r lg:border-r-0' : ''} ${index < 2 ? 'border-b lg:border-b' : 'lg:border-b'} ${selected ? 'bg-ink-950 text-white' : 'hover:bg-paper-100'}`}
                >
                  <span className={`font-mono text-[9px] tabular ${selected ? 'text-ink-400' : 'text-slate-600'}`}>0{index + 1}</span>
                  <span className="mt-3 block lg:mt-0 lg:flex-1">
                    <span className={`block text-sm leading-snug font-semibold ${selected ? 'text-white' : 'text-slate-900'}`}>{item.company}</span>
                    <span className={`mt-1.5 block font-mono text-[9px] ${selected ? 'text-ink-400' : 'text-slate-600'}`}>{item.period}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className={`hidden size-4 lg:block ${selected ? 'text-white' : 'text-slate-600 opacity-0 group-hover:opacity-60'}`} />
                </button>
              )
            })}
          </div>

          <div id="experience-panel" role="tabpanel" aria-labelledby={`experience-tab-${activeIndex}`} tabIndex={0} className="p-6 sm:p-9 lg:col-span-8 lg:p-11">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={role.company}
                initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.26 }}
              >
                <p className="font-mono text-[9px] tracking-[0.15em] text-slate-600 uppercase">{role.period}</p>
                <h3 className="mt-4 max-w-xl font-display text-3xl leading-[1.03] font-bold tracking-[-0.045em] text-slate-900">{role.title}</h3>
                <p className="mt-2 text-sm font-medium text-slate-600">{role.company}</p>
                <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{role.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Role focus">
                  {role.focus.map((tag) => <li key={tag} className="border border-paper-300 px-2.5 py-1 font-mono text-[9px] text-slate-600">{tag}</li>)}
                </ul>

                <button
                  type="button"
                  onClick={() => setDetailsOpen((open) => !open)}
                  aria-expanded={detailsOpen}
                  aria-controls="role-contributions"
                  className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-slate-900 text-sm font-semibold text-slate-900"
                >
                  {detailsOpen ? 'Hide contributions' : `View ${role.highlights.length} key contributions`}
                  {detailsOpen ? <Minus aria-hidden="true" className="size-4" /> : <Plus aria-hidden="true" className="size-4" />}
                </button>

                <AnimatePresence initial={false}>
                  {detailsOpen ? (
                    <motion.div
                      id="role-contributions"
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0.01 : 0.28 }}
                      className="overflow-hidden"
                    >
                      <ul className="mt-6 space-y-3 border-t border-paper-300 pt-5">
                        {role.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                            <span aria-hidden="true" className="mt-[0.65em] size-1 shrink-0 bg-slate-900" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
