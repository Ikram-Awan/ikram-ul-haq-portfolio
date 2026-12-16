import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowRight, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { journeyStages } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const RELEASE_EVIDENCE = [
  {
    metric: '35%',
    label: 'Faster bug resolution',
    detail: 'Cross-functional triage with engineering, QA, design and support at Torque 360.',
  },
  {
    metric: '40%',
    label: 'Fewer scope changes',
    detail: 'Clearer FRS/SRS specifications and pre-build UX alignment at Torque 360.',
  },
  {
    metric: '90%',
    label: 'Targeted OKRs achieved',
    detail: 'Outcome-focused sprint execution and feature delivery at Torque 360.',
  },
  {
    metric: 'F1 54.44%',
    label: 'Leak-free minority-class F1',
    detail: 'Honest model evaluation and threshold analysis in MSc applied ML research.',
  },
] as const

const STAGE_REFLECTIONS: Record<string, string> = {
  discover: 'Listen before specifying: customer discovery, stakeholder workshops and regulatory context prevent building the wrong thing.',
  define: 'Ambiguity shrinks when business rules, scope boundaries and priorities are written down and agreed.',
  align: 'Engineers move faster when API dependencies, system behaviour and edge cases are explicit before sprint commitment.',
  build: 'Prioritised backlogs and steady refinement keep cross-functional teams focused on the highest-value increments.',
  validate: 'Traceable acceptance criteria, QA partnership and leak-free evaluation protect quality and honest decision-making.',
  release: 'A release is a coordinated team effort — readiness checks, clear communication and post-launch support matter as much as the build.',
  learn: 'Adoption data, operational feedback and honest retrospectives turn every release into better inputs for the next cycle.',
}

export function OutcomesAndRecap() {
  const [activeStage, setActiveStage] = useState<string>(journeyStages[6].id)
  const reduceMotion = useReducedMotion()

  return (
    <>
      <section
        id="outcomes"
        aria-labelledby="outcomes-heading"
        className="grid-light border-y border-paper-300 bg-paper-100 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="08"
            eyebrow="Outcomes & Evidence"
            id="outcomes-heading"
            title={
              <>
                Release quality you can trace back to{' '}
                <em className="text-teal-700 italic">verified delivery.</em>
              </>
            }
            description="Complementary delivery and evaluation outcomes from Torque 360 and my MSc applied machine-learning research — never attributed to a single employer."
          />

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-paper-300 bg-paper-300 sm:grid-cols-2 lg:grid-cols-4">
            {RELEASE_EVIDENCE.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.05} className="h-full">
                <div className="flex h-full flex-col justify-between bg-paper-50 p-6 transition-colors hover:bg-white">
                  <span className="font-display text-3xl font-medium tracking-tight text-slate-900 tabular">
                    {item.metric}
                  </span>
                  <div className="mt-5">
                    <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="journey-recap"
        aria-labelledby="journey-recap-heading"
        className="on-dark grid-dark relative overflow-hidden bg-ink-950 py-20 text-white sm:py-24 lg:py-28"
      >
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="09"
            eyebrow="Journey Recap"
            id="journey-recap-heading"
            tone="dark"
            title={
              <>
                Every release feeds the{' '}
                <em className="text-teal-300 italic">next discovery.</em>
              </>
            }
            description="Select any stage to revisit the principle behind it — a continuous loop from ambiguity to measurable outcome."
          />

          <Reveal>
            <div className="mt-12">
              <ol
                className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
                aria-label="Journey recap stages"
              >
                {journeyStages.map((stage, index) => {
                  const selected = activeStage === stage.id
                  return (
                    <li key={stage.id} className="relative">
                      <button
                        type="button"
                        onClick={() => setActiveStage(stage.id)}
                        onFocus={() => setActiveStage(stage.id)}
                        aria-pressed={selected}
                        className={`flex min-h-11 w-full flex-col justify-between border p-3.5 text-left transition-colors ${
                          selected
                            ? 'border-teal-300 bg-teal-300/[0.1]'
                            : 'border-white/12 bg-white/[0.02] hover:border-teal-300/40 hover:bg-white/[0.05]'
                        }`}
                      >
                        <span className="flex items-center justify-between">
                          <span className={`font-mono text-[10px] tabular ${selected ? 'text-teal-300' : 'text-ink-400'}`}>
                            {stage.index}
                          </span>
                          {index === journeyStages.length - 1 ? (
                            <RotateCcw aria-hidden="true" className={`size-3.5 ${selected ? 'text-teal-300' : 'text-ink-400'}`} />
                          ) : (
                            <ArrowRight aria-hidden="true" className={`size-3.5 ${selected ? 'text-teal-300' : 'text-ink-500'}`} />
                          )}
                        </span>
                        <span className={`mt-4 text-sm font-semibold ${selected ? 'text-teal-200' : 'text-ink-200'}`}>
                          {stage.label}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>

              <div className="mt-5 flex flex-col gap-5 border border-white/12 bg-ink-900/80 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <motion.p
                  key={activeStage}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25 }}
                  className="max-w-3xl text-sm leading-relaxed text-ink-200 sm:text-base"
                  aria-live="polite"
                >
                  <strong className="font-semibold text-teal-300">
                    {journeyStages.find((s) => s.id === activeStage)?.label}:{' '}
                  </strong>
                  {STAGE_REFLECTIONS[activeStage]}
                </motion.p>
                <a
                  href="#contact"
                  className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2.5 rounded-full bg-teal-300 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-teal-200"
                >
                  Discuss your challenge
                  <ArrowDownRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
