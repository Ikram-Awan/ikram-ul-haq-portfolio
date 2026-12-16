import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/portfolio'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="on-dark border-t border-white/10 bg-ink-950 text-ink-400">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12 xl:px-14 2xl:px-20">
        <div>
          <a href="#top" className="font-display text-xl font-bold tracking-[-0.04em] text-white">{profile.name}</a>
          <p className="mt-1 font-mono text-[9px] tracking-wide uppercase">Product · Business · Data · Perspective</p>
        </div>
        <div className="flex items-center gap-6">
          <p className="font-mono text-[9px]">© {currentYear}</p>
          <a href="#top" className="inline-flex min-h-10 items-center gap-2 text-xs text-ink-300 transition-colors hover:text-white">
            Back to top <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
