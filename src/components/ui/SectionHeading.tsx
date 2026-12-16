import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: ReactNode
  description?: string
  id: string
}

export function SectionHeading({ index, eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-8">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.16em] text-teal-700 uppercase">
            <span className="tabular">{index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-teal-700/50" />
            <span>{eyebrow}</span>
          </p>
          <h2
            id={id}
            className="mt-5 font-display text-3xl leading-[1.12] font-medium tracking-tight text-slate-900 sm:text-4xl lg:text-[2.85rem]"
          >
            {title}
          </h2>
        </Reveal>
      </div>
      {description ? (
        <div className="flex items-end lg:col-span-4">
          <Reveal delay={0.08}>
            <p className="max-w-md text-base leading-relaxed text-slate-600 lg:pb-1">
              {description}
            </p>
          </Reveal>
        </div>
      ) : null}
    </div>
  )
}
