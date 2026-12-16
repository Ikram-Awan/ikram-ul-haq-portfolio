import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Reveal } from '../ui/Reveal'
import { ProfileDetails } from './ProfileDetails'

const facets = [
  {
    id: 'build',
    label: 'Build',
    title: 'Product, without the ambiguity.',
    copy: 'I connect business, engineering and operations from discovery to release—turning complex requirements into clear, buildable decisions.',
  },
  {
    id: 'analyse',
    label: 'Analyse',
    title: 'Evidence before theatre.',
    copy: 'My software-engineering foundation and MSc in Data Analytics help me question the data, understand the system and evaluate what actually works.',
  },
  {
    id: 'interpret',
    label: 'Interpret',
    title: 'Look for the story beneath the system.',
    copy: 'I write about technology, AI, fintech and geopolitics, following incentives and second-order effects to find who benefits from change.',
  },
] as const

export function About() {
  const [activeId, setActiveId] = useState<(typeof facets)[number]['id']>('build')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()
  const activeIndex = facets.findIndex((facet) => facet.id === activeId)
  const active = facets[activeIndex]

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % facets.length
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + facets.length) % facets.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = facets.length - 1
    if (next === null) return
    event.preventDefault()
    setActiveId(facets[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12 xl:px-14 2xl:px-20">
        <Reveal>
          <p className="font-mono text-[10px] tracking-[0.18em] text-slate-600 uppercase">01 / About</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <h2 id="about-heading" className="max-w-3xl font-display text-4xl leading-[0.98] font-bold tracking-[-0.055em] text-slate-900 sm:text-5xl lg:col-span-8 lg:text-6xl">
              Curious about systems.<br />Interested in people.
            </h2>
            <p className="max-w-md self-end text-base leading-relaxed text-slate-600 lg:col-span-4">
              I’m Ikram, a Brighton-based product person who writes, follows world affairs and enjoys finding the human story inside technical work.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid border-y border-paper-300 lg:grid-cols-12">
          <div role="tablist" aria-label="More about Ikram" className="flex overflow-x-auto border-b border-paper-300 lg:col-span-4 lg:flex-col lg:overflow-visible lg:border-r lg:border-b-0">
            {facets.map((facet, index) => {
              const selected = facet.id === activeId
              return (
                <button
                  key={facet.id}
                  ref={(element) => { tabRefs.current[index] = element }}
                  type="button"
                  role="tab"
                  id={`about-tab-${facet.id}`}
                  aria-selected={selected}
                  aria-controls="about-facet-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(facet.id)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`group relative flex min-h-16 min-w-36 flex-1 items-center gap-4 px-5 text-left transition-colors lg:min-h-24 lg:px-7 ${selected ? 'bg-ink-950 text-white' : 'text-slate-600 hover:bg-paper-100 hover:text-slate-900'}`}
                >
                  <span className={`font-mono text-[9px] tabular ${selected ? 'text-ink-400' : 'text-slate-600'}`}>0{index + 1}</span>
                  <span className="font-display text-lg font-semibold tracking-tight">{facet.label}</span>
                  <ArrowUpRight aria-hidden="true" className={`ml-auto hidden size-4 lg:block ${selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} />
                </button>
              )
            })}
          </div>

          <div
            id="about-facet-panel"
            role="tabpanel"
            aria-labelledby={`about-tab-${active.id}`}
            tabIndex={0}
            className="flex min-h-64 items-center bg-paper-100 p-6 sm:p-9 lg:col-span-8 lg:p-12"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.25 }}
              >
                <p className="font-mono text-[9px] tracking-[0.16em] text-slate-600 uppercase">A little more context</p>
                <h3 className="mt-4 max-w-xl font-display text-2xl leading-tight font-semibold tracking-[-0.035em] text-slate-900 sm:text-3xl">{active.title}</h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{active.copy}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ProfileDetails />
      </div>
    </section>
  )
}
