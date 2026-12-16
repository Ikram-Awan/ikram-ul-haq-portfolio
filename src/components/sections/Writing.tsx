import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { publicationProfiles, writingArticles, writingCategories, type WritingCategory } from '../../data/writing'
import { ExternalLink } from '../ui/ExternalLink'
import { Reveal } from '../ui/Reveal'

export function Writing() {
  const [category, setCategory] = useState<'All' | WritingCategory>('All')
  const [showAll, setShowAll] = useState(false)
  const reduceMotion = useReducedMotion()
  const filteredArticles = writingArticles.filter((article) => category === 'All' || article.category === category)
  const visibleArticles = showAll ? filteredArticles : filteredArticles.slice(0, 3)

  return (
    <section id="writing" aria-labelledby="writing-heading" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12 xl:px-14 2xl:px-20">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-[10px] tracking-[0.18em] text-slate-600 uppercase">04 / Writing</p>
              <h2 id="writing-heading" className="mt-5 max-w-3xl font-display text-4xl leading-[0.98] font-bold tracking-[-0.055em] text-slate-900 sm:text-5xl">Follow the evidence.<br />Question the incentives.</h2>
            </div>
            <p className="max-w-sm self-end text-sm leading-relaxed text-slate-600 lg:col-span-4">Essays on technology, AI, FinTech and geopolitics—plus the occasional story about who benefits when systems change.</p>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col justify-between gap-5 border-b border-paper-300 pb-5 sm:flex-row sm:items-center">
          <div role="group" aria-label="Filter articles by topic" className="flex flex-wrap gap-1.5">
            {writingCategories.map((item) => {
              const selected = category === item
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => { setCategory(item); setShowAll(false) }}
                  className={`min-h-10 border px-3 font-mono text-[10px] transition-colors ${selected ? 'border-ink-950 bg-ink-950 text-white' : 'border-paper-300 text-slate-600 hover:border-slate-600 hover:text-slate-900'}`}
                >
                  {item === 'All' ? 'All topics' : item}
                </button>
              )
            })}
          </div>
          <p className="font-mono text-[9px] tracking-wide text-slate-600 uppercase" aria-live="polite">{filteredArticles.length} essays</p>
        </div>

        <div>
          <AnimatePresence initial={false} mode="popLayout">
            {visibleArticles.map((article, index) => (
              <motion.article
                key={article.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.25, delay: index * 0.035 }}
                className="group border-b border-paper-300 py-6 sm:py-7"
              >
                <div className="grid grid-cols-[2rem_1fr_auto] items-start gap-3 sm:grid-cols-[3rem_9rem_1fr_auto] sm:gap-5">
                  <span className="pt-1 font-mono text-[10px] text-slate-600 tabular">{String(index + 1).padStart(2, '0')}</span>
                  <div className="hidden pt-1 sm:block">
                    <p className="font-mono text-[9px] leading-relaxed tracking-wide text-slate-600 uppercase">{article.category}</p>
                    <time dateTime={article.publishedAt} className="mt-1 block font-mono text-[9px] text-slate-600">{article.dateLabel}</time>
                  </div>
                  <div className="min-w-0">
                    <p className="mb-2 font-mono text-[9px] tracking-wide text-slate-600 uppercase sm:hidden">{article.category} · {article.dateLabel}</p>
                    <h3 className="max-w-3xl font-display text-xl leading-[1.12] font-semibold tracking-[-0.025em] text-slate-900 sm:text-2xl">
                      <ExternalLink href={article.url} showIcon={false} className="transition-colors hover:text-slate-600">{article.title}</ExternalLink>
                    </h3>
                    <details className="mt-3 max-w-2xl text-sm text-slate-600">
                      <summary className="inline-flex min-h-8 cursor-pointer items-center gap-2 font-mono text-[9px] tracking-wide uppercase">Story brief <Plus aria-hidden="true" className="size-3" /></summary>
                      <p className="pt-2 leading-relaxed">{article.summary}</p>
                      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Article topics">
                        {article.tags.map((tag) => <li key={tag} className="font-mono text-[9px] text-slate-600">#{tag.replace(/\s+/g, '')}</li>)}
                      </ul>
                    </details>
                  </div>
                  <ExternalLink href={article.url} showIcon={false} aria-label={`Read ${article.title} on ${article.platform}`} className="inline-flex size-10 items-center justify-center border border-paper-300 text-slate-700 transition-colors group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-white">
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </ExternalLink>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          {filteredArticles.length > 3 ? (
            <button type="button" onClick={() => setShowAll((value) => !value)} className="inline-flex min-h-11 items-center gap-2 self-start border-b border-slate-900 text-sm font-semibold text-slate-900">
              {showAll ? 'Show fewer essays' : `Show all ${filteredArticles.length} essays`}
              {showAll ? <Minus aria-hidden="true" className="size-4" /> : <Plus aria-hidden="true" className="size-4" />}
            </button>
          ) : <span />}
          <div className="flex flex-wrap gap-5">
            {publicationProfiles.map((publication) => (
              <ExternalLink key={publication.platform} href={publication.url} showIcon={false} className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-800">
                {publication.ctaLabel}
                <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </ExternalLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
