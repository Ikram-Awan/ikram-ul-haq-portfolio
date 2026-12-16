import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, BookOpen, Filter, PenLine } from 'lucide-react'
import { useState } from 'react'
import { ExternalLink } from '../ui/ExternalLink'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import {
  publicationProfiles,
  writingArticles,
  writingCategories,
  writingPlatforms,
  writingPracticePoints,
  type PublicationPlatform,
  type WritingCategory,
} from '../../data/writing'

export function Writing() {
  const [category, setCategory] = useState<'All' | WritingCategory>('All')
  const [platform, setPlatform] = useState<'All' | PublicationPlatform>('All')
  const reduceMotion = useReducedMotion()

  const visibleArticles = writingArticles.filter((article) => {
    const categoryMatch = category === 'All' || article.category === category
    const platformMatch =
      platform === 'All' ||
      article.platform === platform ||
      article.alsoOn?.platform === platform
    return categoryMatch && platformMatch
  })

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="border-y border-paper-300 bg-paper-100 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="05"
          eyebrow="Published Writing"
          id="writing-heading"
          title={
            <>
              Writing <em className="text-teal-700 italic">&amp; Analysis</em>
            </>
          }
          description="Alongside product delivery, I write about technology, artificial intelligence, FinTech, digital payments and geopolitics. My work in digital products shapes my technology writing, while my interest in history and world affairs informs my geopolitical analysis."
        />

        <Reveal>
          <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden border border-paper-300 bg-paper-300 sm:grid-cols-2 lg:grid-cols-4">
            {writingPracticePoints.map((point, index) => (
              <li key={point.label} className="bg-paper-50 p-4 sm:p-5">
                <span className="font-mono text-[10px] text-teal-700 tabular">0{index + 1}</span>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">{point.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{point.detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-10 flex flex-col gap-4 border-b border-paper-300 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter articles by topic"
          >
            <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-slate-600 uppercase">
              <Filter aria-hidden="true" className="size-3.5" />
              Topic
            </span>
            {writingCategories.map((cat) => {
              const pressed = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setCategory(cat)}
                  className={`inline-flex min-h-11 items-center rounded-full border px-3.5 font-mono text-[11px] font-medium transition-colors ${
                    pressed
                      ? 'border-ink-950 bg-ink-950 text-white'
                      : 'border-paper-300 bg-paper-50 text-slate-700 hover:border-teal-700/50 hover:text-teal-800'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter articles by platform"
          >
            <span className="mr-1 font-mono text-[10px] tracking-[0.14em] text-slate-600 uppercase">
              Platform
            </span>
            {writingPlatforms.map((p) => {
              const pressed = platform === p
              return (
                <button
                  key={p}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setPlatform(p)}
                  className={`inline-flex min-h-11 items-center rounded-full border px-3.5 font-mono text-[11px] font-medium transition-colors ${
                    pressed
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-paper-300 bg-paper-50 text-slate-700 hover:border-teal-700/50 hover:text-teal-800'
                  }`}
                >
                  {p === 'All' ? 'All platforms' : p}
                </button>
              )
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visibleArticles.length} of {writingArticles.length} articles
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <AnimatePresence initial={false}>
            {visibleArticles.map((article, index) => (
              <motion.article
                key={article.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.3, delay: index * 0.03 }}
                className="group relative flex flex-col justify-between border border-paper-300 bg-paper-50 p-6 transition-colors hover:border-teal-700/40 hover:bg-white sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-sm bg-ink-950 px-2 py-0.5 font-mono text-[9px] font-medium tracking-[0.12em] text-white uppercase">
                        {article.platform}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.1em] text-teal-700 uppercase">
                        {article.category}
                      </span>
                    </div>
                    <time
                      dateTime={article.publishedAt}
                      className="font-mono text-[10px] text-slate-600 tabular"
                    >
                      {article.dateLabel}
                    </time>
                  </div>

                  <h3 className="mt-4 font-display text-xl leading-snug font-medium text-slate-900 sm:text-[1.4rem]">
                    <ExternalLink
                      href={article.url}
                      showIcon={false}
                      className="transition-colors group-hover:text-teal-800"
                    >
                      {article.title}
                    </ExternalLink>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-paper-200 pt-4">
                  <ul className="flex flex-wrap gap-x-2.5 gap-y-1" aria-label="Article topics">
                    {article.tags.map((tag) => (
                      <li key={tag} className="font-mono text-[10px] text-slate-600">
                        #{tag.replace(/\s+/g, '')}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-4">
                    {article.alsoOn ? (
                      <ExternalLink
                        href={article.alsoOn.url}
                        className="inline-flex min-h-11 items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-teal-700"
                      >
                        Also on {article.alsoOn.platform}
                      </ExternalLink>
                    ) : null}
                    <ExternalLink
                      href={article.url}
                      showIcon={false}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
                    >
                      Read article
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </ExternalLink>
                  </div>
                </div>
              </motion.article>
            ))}

            <motion.aside
              key="publication-profiles"
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.3 }}
              aria-label="Publication profiles"
              className="on-dark grid-dark flex flex-col justify-between border border-ink-800 bg-ink-950 p-6 text-white sm:p-7"
            >
              <div>
                <p className="flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.16em] text-teal-300 uppercase">
                  <PenLine aria-hidden="true" className="size-3.5" />
                  Publication profiles
                </p>
                <h3 className="mt-3 font-display text-2xl leading-snug font-medium text-white">
                  More essays and analysis
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">
                  Follow new writing on Substack or browse the full archive on Medium.
                </p>
              </div>

              <ul className="mt-6 space-y-4">
                {publicationProfiles.map((pub) => (
                  <li key={pub.platform} className="border-t border-white/10 pt-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] text-teal-300">
                          {pub.platform} · {pub.handle}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-300">{pub.focus}</p>
                      </div>
                      <BookOpen aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink-400" />
                    </div>
                    <ExternalLink
                      href={pub.url}
                      showIcon={false}
                      className="group mt-3 inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-full border border-teal-300/40 bg-teal-300/[0.08] px-4 py-2 text-sm font-semibold text-teal-200 transition-colors hover:bg-teal-300/20 hover:text-white"
                    >
                      {pub.ctaLabel}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </motion.aside>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
