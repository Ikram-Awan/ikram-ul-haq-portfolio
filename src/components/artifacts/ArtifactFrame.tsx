import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

interface ArtifactFrameProps {
  label: string
  meta?: string
  notice?: string
  dark?: boolean
  children: ReactNode
}

export function ArtifactFrame({ label, meta, notice, dark = false, children }: ArtifactFrameProps) {
  return (
    <figure
      className={`border ${
        dark ? 'border-white/12 bg-ink-900/70' : 'border-paper-300 bg-paper-50'
      }`}
    >
      <figcaption
        className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 sm:px-5 ${
          dark ? 'border-white/10' : 'border-paper-200'
        }`}
      >
        <span
          className={`font-mono text-[10px] font-medium tracking-[0.14em] uppercase ${
            dark ? 'text-teal-300' : 'text-teal-700'
          }`}
        >
          {label}
        </span>
        {meta ? (
          <span className={`font-mono text-[10px] tabular ${dark ? 'text-ink-400' : 'text-slate-600'}`}>
            {meta}
          </span>
        ) : null}
      </figcaption>
      <div className="p-4 sm:p-5">{children}</div>
      {notice ? (
        <p
          className={`flex items-start gap-2 border-t px-4 py-2.5 text-[11px] leading-relaxed sm:px-5 ${
            dark ? 'border-white/10 text-ink-400' : 'border-paper-200 text-slate-600'
          }`}
        >
          <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          {notice}
        </p>
      ) : null}
    </figure>
  )
}
