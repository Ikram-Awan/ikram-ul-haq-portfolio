import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Check, ChevronDown, Filter } from 'lucide-react'
import { useRef, useState } from 'react'
import { MlPipelineExplorer } from '../artifacts/MlPipelineExplorer'
import { ProcessFlowArtifact, SampleStoryArtifact } from '../artifacts/DeliveryArtifacts'
import { VisaFlow } from '../artifacts/VisaFlow'
import { ExternalLink } from '../ui/ExternalLink'
import { SectionHeading } from '../ui/SectionHeading'
import {
  caseCategories,
  caseStudies,
  type CaseCategory,
  type CaseStudy,
} from '../../data/portfolio'

const CASE_TABS = ['Overview', 'Technical Approach', 'Artifacts', 'Outcomes'] as const
type CaseTab = (typeof CASE_TABS)[number]

function caseIdFromHash(): string | null {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash.startsWith('case-')) return null
  const targetId = hash.replace(/^case-/, '')
  return caseStudies.some((study) => study.id === targetId) ? targetId : null
}

function CaseStudyPanel({ study, dark }: { study: CaseStudy; dark: boolean }) {
  const [tab, setTab] = useState<CaseTab>('Overview')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null
    if (event.key === 'ArrowRight') next = (index + 1) % CASE_TABS.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + CASE_TABS.length) % CASE_TABS.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = CASE_TABS.length - 1

    if (next !== null) {
      event.preventDefault()
      setTab(CASE_TABS[next])
      tabRefs.current[next]?.focus()
    }
  }

  return (
    <div className="px-1 pb-8 sm:px-4 lg:px-6 lg:pb-10">
      <div
        role="tablist"
        aria-label={`${study.title} sections`}
        className={`flex flex-nowrap gap-1 overflow-x-auto border-b pb-px ${dark ? 'border-white/15' : 'border-paper-300'}`}
      >
        {CASE_TABS.map((label, index) => {
          const selected = tab === label
          return (
            <button
              key={label}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              type="button"
              role="tab"
              id={`case-${study.id}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`case-${study.id}-tabpanel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setTab(label)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={`relative inline-flex min-h-11 shrink-0 items-center px-3 font-mono text-[11px] font-medium tracking-wide whitespace-nowrap transition-colors sm:px-4 ${
                selected
                  ? dark
                    ? 'text-teal-300'
                    : 'text-teal-800'
                  : dark
                    ? 'text-ink-400 hover:text-ink-200'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
              {selected ? (
                <motion.span
                  layoutId={reduceMotion ? undefined : `case-tab-line-${study.id}`}
                  className={`absolute inset-x-0 -bottom-px h-0.5 ${dark ? 'bg-teal-300' : 'bg-teal-700'}`}
                  transition={{ duration: 0.2 }}
                />
              ) : null}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`case-${study.id}-tabpanel`}
        aria-labelledby={`case-${study.id}-tab-${CASE_TABS.indexOf(tab)}`}
        tabIndex={0}
        className="mt-6 rounded-sm"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {tab === 'Overview' ? (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div>
                  <h4 className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${dark ? 'text-teal-300' : 'text-teal-700'}`}>
                    The problem
                  </h4>
                  <p className={`mt-3 text-sm leading-relaxed sm:text-base ${dark ? 'text-ink-200' : 'text-slate-700'}`}>
                    {study.problem}
                  </p>
                  <h4 className={`mt-6 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${dark ? 'text-teal-300' : 'text-teal-700'}`}>
                    Key actions
                  </h4>
                  <ol className="mt-3 space-y-2.5">
                    {study.keyActions.map((action, i) => (
                      <li key={action} className={`flex gap-3 text-sm leading-relaxed ${dark ? 'text-ink-200' : 'text-slate-700'}`}>
                        <span className={`font-mono text-[10px] tabular ${dark ? 'text-teal-300' : 'text-teal-700'}`}>
                          0{i + 1}
                        </span>
                        {action}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex flex-col justify-between gap-6">
                  <div className={`border-l-2 p-4 sm:p-5 ${dark ? 'border-teal-300 bg-white/[0.04]' : 'border-teal-700 bg-paper-100'}`}>
                    <h4 className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${dark ? 'text-teal-300' : 'text-teal-700'}`}>
                      Verified outcome
                    </h4>
                    <p className={`mt-2.5 font-display text-lg leading-snug font-medium sm:text-xl ${dark ? 'text-white' : 'text-slate-900'}`}>
                      {study.primaryOutcome}
                    </p>
                  </div>
                  <div>
                    <h4 className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${dark ? 'text-teal-300' : 'text-teal-700'}`}>
                      Skills & technologies applied
                    </h4>
                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Skills applied">
                      {study.tags.map((tag) => (
                        <li
                          key={tag}
                          className={`rounded-sm px-2.5 py-1 font-mono text-[10px] ${
                            dark ? 'border border-white/12 bg-white/[0.04] text-ink-200' : 'bg-paper-200 text-slate-700'
                          }`}
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    {study.link ? (
                      <ExternalLink
                        href={study.link.href}
                        className={`group mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold transition-colors ${
                          dark ? 'text-teal-300 hover:text-teal-200' : 'text-teal-700 hover:text-teal-800'
                        }`}
                      >
                        View project on GitHub
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </ExternalLink>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}

            {tab === 'Technical Approach' ? (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <h4 className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${dark ? 'text-teal-300' : 'text-teal-700'}`}>
                    How I approached the work
                  </h4>
                  <ul className="mt-4 space-y-4">
                    {study.technicalApproach.map((point, i) => (
                      <li key={point} className="flex gap-4">
                        <span className={`mt-0.5 font-mono text-xs tabular ${dark ? 'text-teal-300' : 'text-teal-700'}`}>
                          0{i + 1}
                        </span>
                        <p className={`text-sm leading-relaxed sm:text-base ${dark ? 'text-ink-200' : 'text-slate-700'}`}>
                          {point}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-4">
                  <div className={`border p-4 ${dark ? 'border-white/12 bg-white/[0.03]' : 'border-paper-300 bg-paper-100'}`}>
                    <p className={`font-mono text-[10px] tracking-[0.14em] uppercase ${dark ? 'text-ink-400' : 'text-slate-600'}`}>
                      Context
                    </p>
                    <p className={`mt-2 text-sm font-medium ${dark ? 'text-white' : 'text-slate-900'}`}>
                      {study.context}
                    </p>
                    <p className={`mt-4 font-mono text-[10px] tracking-[0.14em] uppercase ${dark ? 'text-ink-400' : 'text-slate-600'}`}>
                      Focus
                    </p>
                    <p className={`mt-2 text-sm ${dark ? 'text-ink-200' : 'text-slate-700'}`}>
                      {study.category}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {tab === 'Artifacts' ? (
              <div>
                {study.visaFlow ? <VisaFlow stages={study.visaFlow} /> : null}
                {study.mlPipeline && study.modelComparison ? (
                  <MlPipelineExplorer stages={study.mlPipeline} comparison={study.modelComparison} />
                ) : null}
                {study.sampleStory ? <SampleStoryArtifact story={study.sampleStory} /> : null}
                {study.processFlow ? <ProcessFlowArtifact steps={study.processFlow} /> : null}
                {study.note ? (
                  <p className={`mt-4 text-xs leading-relaxed italic ${dark ? 'text-ink-400' : 'text-slate-600'}`}>
                    {study.note}
                  </p>
                ) : null}
              </div>
            ) : null}

            {tab === 'Outcomes' ? (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <h4 className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${dark ? 'text-teal-300' : 'text-teal-700'}`}>
                    Verified outcomes
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {study.outcomes.map((outcome) => (
                      <li key={outcome} className={`flex gap-3 text-sm leading-relaxed sm:text-base ${dark ? 'text-ink-200' : 'text-slate-800'}`}>
                        <Check aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${dark ? 'text-teal-300' : 'text-teal-700'}`} />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                  {study.note ? (
                    <p className={`mt-5 border-t pt-4 text-xs leading-relaxed italic ${dark ? 'border-white/10 text-ink-400' : 'border-paper-300 text-slate-600'}`}>
                      {study.note}
                    </p>
                  ) : null}
                </div>
                {study.link ? (
                  <div className="lg:col-span-4">
                    <ExternalLink
                      href={study.link.href}
                      className={`inline-flex min-h-11 w-full items-center justify-between gap-3 border px-4 py-3 text-sm font-semibold transition-colors ${
                        dark
                          ? 'border-teal-300/40 bg-teal-300/10 text-teal-200 hover:bg-teal-300/20'
                          : 'border-teal-700/30 bg-teal-700/[0.06] text-teal-800 hover:bg-teal-700/[0.12]'
                      }`}
                    >
                      Open GitHub repository
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </ExternalLink>
                  </div>
                ) : null}
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function CaseStudies() {
  const [category, setCategory] = useState<'All' | CaseCategory>('All')
  const initialId = caseIdFromHash() ?? 'visa-plus'
  const [openId, setOpenId] = useState<string | null>(initialId)
  const headerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()

  const visibleStudies =
    category === 'All' ? caseStudies : caseStudies.filter((s) => s.category === category)

  const selectCategory = (next: 'All' | CaseCategory) => {
    setCategory(next)
    const filtered = next === 'All' ? caseStudies : caseStudies.filter((s) => s.category === next)
    if (!filtered.some((s) => s.id === openId)) {
      setOpenId(filtered[0]?.id ?? null)
    }
  }

  const onHeaderKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null
    if (event.key === 'ArrowDown') next = (index + 1) % visibleStudies.length
    else if (event.key === 'ArrowUp') next = (index - 1 + visibleStudies.length) % visibleStudies.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = visibleStudies.length - 1

    if (next !== null) {
      event.preventDefault()
      headerRefs.current[next]?.focus()
    }
  }

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="04"
          eyebrow="Case Studies"
          id="case-studies-heading"
          title={
            <>
              Delivery evidence, from regulated payments to{' '}
              <em className="text-teal-700 italic">applied machine learning.</em>
            </>
          }
          description="Filter by discipline and expand any case study to explore the overview, technical approach, sanitized artifacts and verified outcomes."
        />

        <div className="mt-10 flex flex-wrap items-center gap-2 lg:mt-12" role="group" aria-label="Filter case studies by category">
          <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-slate-600 uppercase">
            <Filter aria-hidden="true" className="size-3.5" />
            Filter
          </span>
          {caseCategories.map((cat) => {
            const pressed = category === cat
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={pressed}
                onClick={() => selectCategory(cat)}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 font-mono text-[11px] font-medium transition-colors ${
                  pressed
                    ? 'border-ink-950 bg-ink-950 text-white'
                    : 'border-paper-300 bg-paper-50 text-slate-700 hover:border-teal-700/50 hover:text-teal-800'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div className="mt-6 border-t border-paper-300">
          <AnimatePresence initial={false}>
            {visibleStudies.map((study, index) => {
              const isOpen = openId === study.id
              const dark = study.category === 'Applied ML'
              const headerId = `case-${study.id}-header`
              const panelId = `case-${study.id}-panel`

              return (
                <motion.article
                  key={study.id}
                  id={`case-${study.id}`}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.25 }}
                  aria-labelledby={headerId}
                  className={`scroll-mt-36 border-b transition-colors ${
                    isOpen
                      ? dark
                        ? 'on-dark border-ink-800 bg-ink-950 text-white'
                        : 'border-paper-300 bg-paper-100/80'
                      : 'border-paper-300'
                  }`}
                >
                  <h3>
                    <button
                      ref={(el) => {
                        headerRefs.current[index] = el
                      }}
                      type="button"
                      id={headerId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : study.id)}
                      onKeyDown={(event) => onHeaderKeyDown(event, index)}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 px-2 py-6 text-left sm:gap-5 sm:px-4 lg:grid-cols-[2.5rem_1fr_auto_auto] lg:items-center lg:px-5"
                    >
                      <span
                        className={`pt-1 font-mono text-xs tabular lg:pt-0 ${
                          isOpen
                            ? dark
                              ? 'text-teal-300'
                              : 'text-teal-700'
                            : 'text-slate-600'
                        }`}
                      >
                        {study.number}
                      </span>

                      <span className="min-w-0">
                        <span
                          className={`inline-block font-mono text-[9px] font-medium tracking-[0.16em] uppercase ${
                            dark && isOpen ? 'text-teal-300' : 'text-teal-700'
                          }`}
                        >
                          {study.category}
                        </span>
                        <span
                          className={`mt-1.5 block font-display text-xl leading-snug font-medium sm:text-2xl ${
                            isOpen
                              ? dark
                                ? 'text-white'
                                : 'text-slate-900'
                              : dark
                                ? 'text-slate-800'
                                : 'text-slate-800 group-hover:text-teal-800'
                          }`}
                        >
                          {study.title}
                        </span>
                        <span className={`mt-1 block text-xs ${isOpen && dark ? 'text-ink-300' : 'text-slate-600'}`}>
                          {study.context}
                        </span>
                        {!isOpen ? (
                          <span className={`mt-2.5 block max-w-3xl text-sm leading-relaxed ${dark && isOpen ? 'text-ink-300' : 'text-slate-600'}`}>
                            {study.problem}
                          </span>
                        ) : null}
                      </span>

                      <span className="hidden max-w-52 text-right lg:block">
                        <span
                          className={`inline-block rounded-full border px-3 py-1 text-[11px] font-medium ${
                            dark && isOpen
                              ? 'border-teal-300/30 bg-teal-300/10 text-teal-200'
                              : 'border-teal-700/25 bg-teal-700/[0.07] text-teal-800'
                          }`}
                        >
                          {study.outcomeBadge}
                        </span>
                      </span>

                      <span
                        className={`mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border transition-all lg:mt-0 ${
                          isOpen
                            ? dark
                              ? 'rotate-180 border-teal-300 bg-teal-300 text-ink-950'
                              : 'rotate-180 border-teal-700 bg-teal-700 text-white'
                            : 'border-paper-300 bg-paper-50 text-slate-700 group-hover:border-teal-700/50 group-hover:text-teal-700'
                        }`}
                      >
                        <ChevronDown aria-hidden="true" className="size-4" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="panel"
                        id={panelId}
                        role="region"
                        aria-labelledby={headerId}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0.01 : 0.36, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <CaseStudyPanel study={study} dark={dark} />
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
