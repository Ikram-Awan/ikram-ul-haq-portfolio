import { aboutPrinciples } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="01"
          eyebrow="About"
          id="about-heading"
          title={
            <>
              Bridging business intent and{' '}
              <em className="text-teal-700 italic">technical delivery.</em>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-display text-2xl leading-snug font-normal text-slate-900">
                I’m a Product Owner and Business Analyst who enjoys making complex products clear,
                buildable and accountable to real outcomes.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700">
                <p>
                  Across FinTech, payments and SaaS, I translate business and regulatory
                  requirements into user stories, specifications and prioritised sprint
                  deliverables. I coordinate product, engineering, UX, QA, operations and
                  compliance stakeholders from discovery through release and post-launch support.
                </p>
                <p>
                  My <strong className="font-semibold text-slate-900">MSc in Data Analytics</strong>{' '}
                  supports analytical product thinking and applied AI/ML knowledge — helping me
                  evaluate evidence, define meaningful metrics and work effectively with data. My{' '}
                  <strong className="font-semibold text-slate-900">
                    BS in Software Engineering
                  </strong>{' '}
                  provides the technical foundation to collaborate closely with engineers on APIs,
                  system behaviour and implementation trade-offs.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-paper-300 pt-6">
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-slate-600 uppercase">
                    Domain focus
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-slate-900">
                    FinTech · Payments · SaaS
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-slate-600 uppercase">
                    Working style
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-slate-900">
                    Structured · Collaborative · Evidence-led
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-paper-300">
              {aboutPrinciples.map((principle, index) => (
                <li key={principle.step} className="border-b border-paper-300">
                  <Reveal delay={index * 0.07}>
                    <div className="group grid grid-cols-[3.5rem_1fr] gap-4 py-7 sm:grid-cols-[5rem_1fr] sm:gap-6 sm:py-8">
                      <div className="pt-1">
                        <span className="font-mono text-xs text-teal-700 tabular">
                          0{index + 1}
                        </span>
                        <span className="mt-2 block h-px w-6 bg-teal-700/40 transition-all group-hover:w-10" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-teal-700 uppercase">
                          {principle.step}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-medium text-slate-900 sm:text-2xl">
                          {principle.title}
                        </h3>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
