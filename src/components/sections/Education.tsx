import { Award, GraduationCap } from 'lucide-react'
import { education, professionalDevelopment } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="07"
          eyebrow="Education & Development"
          id="education-heading"
          title={
            <>
              Formal foundations in software and{' '}
              <em className="text-teal-700 italic">data analytics.</em>
            </>
          }
          description="Continuous professional development across agile delivery, business analysis and data programming."
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h3 className="flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-slate-900 uppercase">
              <GraduationCap aria-hidden="true" className="size-4.5 text-teal-700" />
              Education
            </h3>
            <ol className="mt-6 border-t border-paper-300">
              {education.map((item, index) => (
                <li key={item.degree} className="border-b border-paper-300">
                  <Reveal delay={index * 0.06}>
                    <article className="py-7 sm:py-8">
                      <p className="font-mono text-xs font-medium text-teal-700">
                        <time dateTime={item.startDate}>{item.period.split(' – ')[0]}</time>
                        <span aria-hidden="true"> – </span>
                        <time dateTime={item.endDate}>{item.period.split(' – ')[1]}</time>
                      </p>
                      <h4 className="mt-3 font-display text-2xl font-medium text-slate-900">
                        {item.degree}
                      </h4>
                      <p className="mt-1.5 text-sm font-medium text-slate-700">
                        {item.institution} · {item.location}
                      </p>
                      <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="border border-paper-300 bg-paper-100 p-6 sm:p-8">
                <h3 className="flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-slate-900 uppercase">
                  <Award aria-hidden="true" className="size-4.5 text-teal-700" />
                  Professional Development
                </h3>
                <ul className="mt-6 divide-y divide-paper-300 border-t border-paper-300">
                  {professionalDevelopment.map((cert) => (
                    <li key={cert.name} className="flex items-start gap-4 py-4.5">
                      <span
                        aria-hidden="true"
                        className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-teal-700/30 bg-teal-700/[0.06]"
                      >
                        <span className="size-1.5 rounded-full bg-teal-700" />
                      </span>
                      <div>
                        <p className="text-sm leading-snug font-semibold text-slate-900">
                          {cert.name}
                        </p>
                        <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-slate-600 uppercase">
                          {cert.area}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
