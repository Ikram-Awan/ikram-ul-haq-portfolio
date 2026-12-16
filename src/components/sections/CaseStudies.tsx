import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { caseStudies } from '../../data/portfolio'
import { ExternalLink } from '../ui/ExternalLink'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

function caseIdFromHash(): string | null {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash.startsWith('case-')) return null
  const targetId = hash.replace(/^case-/, '')
  return caseStudies.some((study) => study.id === targetId) ? targetId : null
}

export function CaseStudies() {
  const [openId, setOpenId] = useState<string | null>(() => caseIdFromHash() ?? 'visa-plus')
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onHashChange = () => {
      const targetId = caseIdFromHash()
      if (targetId) setOpenId(targetId)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id))
  }

  const onHeaderKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % caseStudies.length
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + caseStudies.length) % caseStudies.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = caseStudies.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      buttonRefs.current[nextIndex]?.focus()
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
          index="03"
          eyebrow="Case Studies"
          id="case-studies-heading"
          title={
            <>
              Selected work, from regulated rails to{' '}
              <em className="text-teal-700 italic">applied analytics.</em>
            </>
          }
          description="Expand any case study to see the problem, my role, the actions taken and the verified outcomes."
        />

        <div className="mt-12 border-t border-paper-300 lg:mt-16">
          {caseStudies.map((study, index) => {
            const isOpen = openId === study.id
            const headerId = `case-${study.id}-header`
            const panelId = `case-${study.id}-panel`

            return (
              <Reveal key={study.id} delay={index * 0.04}>
                <article
                  id={`case-${study.id}`}
                  aria-labelledby={headerId}
                  className={`scroll-mt-28 border-b transition-colors ${
                    isOpen ? 'border-paper-300 bg-paper-100/70' : 'border-paper-300'
                  }`}
                >
                  <h3>
                    <button
                      ref={(el) => {
                        buttonRefs.current[index] = el
                      }}
                      type="button"
                      id={headerId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(study.id)}
                      onKeyDown={(event) => onHeaderKeyDown(event, index)}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 px-1 py-6 text-left sm:gap-6 sm:px-4 sm:py-8 lg:grid-cols-[3.5rem_1fr_auto_auto] lg:items-center lg:px-6"
                    >
                      <span
                        className={`pt-1 font-mono text-xs tabular transition-colors lg:pt-0 ${
                          isOpen ? 'text-teal-700' : 'text-slate-600 group-hover:text-teal-700'
                        }`}
                      >
                        {study.number}
                      </span>

                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] font-medium tracking-[0.16em] text-teal-700 uppercase">
                          {study.category}
                        </span>
                        <span
                          className={`mt-2 block font-display text-xl leading-snug font-medium transition-colors sm:text-2xl lg:text-[1.75rem] ${
                            isOpen ? 'text-slate-900' : 'text-slate-800 group-hover:text-teal-800'
                          }`}
                        >
                          {study.title}
                        </span>
                        <span className="mt-2 block text-xs text-slate-600 sm:text-sm">
                          {study.context}
                        </span>
                        <span className="mt-3 block max-w-2xl text-sm leading-relaxed text-slate-600 lg:hidden">
                          {study.summary}
                        </span>
                      </span>

                      <span className="hidden max-w-56 text-right lg:block">
                        <span className="inline-block rounded-full border border-teal-700/25 bg-teal-700/[0.07] px-3 py-1 text-xs font-medium text-teal-800">
                          {study.outcomeBadge}
                        </span>
                      </span>

                      <span
                        className={`mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border transition-all lg:mt-0 ${
                          isOpen
                            ? 'rotate-180 border-teal-700 bg-teal-700 text-white'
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
                        transition={{
                          duration: reduceMotion ? 0.01 : 0.38,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-1 pb-9 sm:px-4 lg:px-6 lg:pb-12">
                          <div className="mb-7 lg:hidden">
                            <span className="inline-block rounded-full border border-teal-700/25 bg-teal-700/[0.07] px-3 py-1 text-xs font-medium text-teal-800">
                              {study.outcomeBadge}
                            </span>
                          </div>

                          <p className="hidden max-w-3xl border-l-2 border-teal-600 pl-4 text-sm leading-relaxed text-slate-700 sm:text-base lg:block">
                            {study.summary}
                          </p>

                          <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-8 lg:mt-8 lg:grid-cols-2">
                            <div>
                              <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-teal-700 uppercase">
                                Problem
                              </h4>
                              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                                {study.problem}
                              </p>
                            </div>

                            <div>
                              <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-teal-700 uppercase">
                                Role
                              </h4>
                              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                                {study.role}
                              </p>
                            </div>

                            <div>
                              <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-teal-700 uppercase">
                                Actions
                              </h4>
                              <ul className="mt-3 space-y-2.5">
                                {study.actions.map((action) => (
                                  <li
                                    key={action}
                                    className="flex gap-3 text-sm leading-relaxed text-slate-700"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-[0.55em] size-1 shrink-0 bg-teal-600"
                                    />
                                    {action}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="border border-paper-300 bg-paper-50 p-5 sm:p-6">
                              <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-teal-700 uppercase">
                                Outcomes
                              </h4>
                              <ul className="mt-3 space-y-2.5">
                                {study.outcomes.map((outcome) => (
                                  <li
                                    key={outcome}
                                    className="flex gap-2.5 text-sm leading-relaxed text-slate-800"
                                  >
                                    <Check
                                      aria-hidden="true"
                                      className="mt-0.5 size-4 shrink-0 text-teal-700"
                                    />
                                    {outcome}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {study.note ? (
                            <p className="mt-6 text-xs leading-relaxed text-slate-600 italic">
                              {study.note}
                            </p>
                          ) : null}

                          <div className="mt-7 flex flex-col gap-5 border-t border-paper-300 pt-5 sm:flex-row sm:items-center sm:justify-between">
                            <ul className="flex flex-wrap gap-1.5" aria-label="Skills applied">
                              {study.tags.map((tag) => (
                                <li
                                  key={tag}
                                  className="rounded-sm bg-paper-200 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                                >
                                  {tag}
                                </li>
                              ))}
                            </ul>

                            {study.link ? (
                              <ExternalLink
                                href={study.link.href}
                                className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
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
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
