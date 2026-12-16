import { skillGroups } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-y border-paper-300 bg-paper-100 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="06"
          eyebrow="Skills & Capabilities"
          id="skills-heading"
          title={
            <>
              A practical toolkit across product, analysis and{' '}
              <em className="text-teal-700 italic">applied data.</em>
            </>
          }
          description="Grounded in day-to-day product ownership and business analysis, complemented by postgraduate data analytics and machine-learning study."
        />

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-paper-300 bg-paper-300 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.06} className="h-full">
              <section
                aria-labelledby={`skill-group-${index}`}
                className="flex h-full flex-col bg-paper-50 p-6 transition-colors hover:bg-white sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-teal-700 tabular">
                    0{index + 1}
                  </span>
                  <span aria-hidden="true" className="h-px w-8 bg-paper-300" />
                </div>
                <h3
                  id={`skill-group-${index}`}
                  className="mt-5 font-display text-xl leading-snug font-medium text-slate-900 sm:text-2xl"
                >
                  {group.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {group.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-paper-200 pt-5">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5 text-sm text-slate-800">
                      <span
                        aria-hidden="true"
                        className="mt-[0.45em] size-1.5 shrink-0 border border-teal-700 bg-teal-700/20"
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
