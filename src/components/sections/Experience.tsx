import { experience } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const METRIC_PATTERN = /(100\+|25%|40%|35%|90%|six months|Visa\+)/g
const METRIC_EXACT = /^(100\+|25%|40%|35%|90%|six months|Visa\+)$/

function HighlightedText({ text }: { text: string }) {
  const parts = text.split(METRIC_PATTERN)
  return (
    <>
      {parts.map((part, index) =>
        METRIC_EXACT.test(part) ? (
          <strong key={`${part}-${index}`} className="font-semibold text-slate-900">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="grid-light border-y border-paper-300 bg-paper-100 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="02"
          eyebrow="Professional Experience"
          id="experience-heading"
          title={
            <>
              Five years of shipping regulated,{' '}
              <em className="text-teal-700 italic">customer-facing products.</em>
            </>
          }
          description="A track record spanning payment-network integrations, FinTech mobile apps, 0-to-1 SaaS delivery and business-process analysis."
        />

        <ol className="mt-14 space-y-0 border-t border-paper-300 lg:mt-20">
          {experience.map((role, index) => (
            <li key={role.company} className="border-b border-paper-300">
              <Reveal delay={index * 0.04}>
                <article
                  aria-labelledby={`role-${index}-title`}
                  className="group grid grid-cols-1 gap-6 py-9 sm:py-11 lg:grid-cols-12 lg:gap-12"
                >
                  <div className="relative lg:col-span-4 lg:pl-8">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 left-0 hidden size-2.5 rotate-45 border border-teal-700 bg-paper-100 transition-colors group-hover:bg-teal-600 lg:block"
                    />
                    <p className="font-mono text-xs font-medium tracking-wide text-teal-700">
                      <time dateTime={role.startDate}>{role.period.split(' – ')[0]}</time>
                      <span aria-hidden="true"> – </span>
                      <time dateTime={role.endDate}>{role.period.split(' – ')[1]}</time>
                      <span className="sr-only">{role.period}</span>
                    </p>
                    <p className="mt-3 font-display text-2xl leading-tight font-medium text-slate-900">
                      {role.company}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Key focus areas">
                      {role.focus.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-sm border border-paper-300 bg-paper-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-8">
                    <h3
                      id={`role-${index}-title`}
                      className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl"
                    >
                      {role.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                      {role.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {role.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                          <span
                            aria-hidden="true"
                            className="mt-[0.6em] size-1 shrink-0 bg-teal-600"
                          />
                          <span>
                            <HighlightedText text={highlight} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
