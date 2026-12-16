import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { ExternalLink } from '../ui/ExternalLink'
import { HeroVisual } from './HeroVisual'

export function Hero() {
  const reduceMotion = useReducedMotion()

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: 0.08 },
    },
  }

  const item = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] as const },
    },
  }

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="on-dark relative overflow-hidden bg-ink-950 text-white"
    >
      <div aria-hidden="true" className="grid-dark mask-fade-b absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 h-[34rem] w-[34rem] rounded-full bg-teal-500/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-18 hidden h-px bg-white/6 lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-[8.333%] hidden w-px bg-white/5 xl:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-30 pb-16 sm:px-8 sm:pt-34 lg:px-12 lg:pt-40 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="lg:col-span-7"
          >
            <motion.div variants={item} className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-teal-300/[0.07] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-teal-300 uppercase">
                <span className="size-1.5 rounded-full bg-teal-300" />
                {profile.role}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-ink-300">
                <MapPin aria-hidden="true" className="size-3.5 text-teal-300" />
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              id="hero-heading"
              className="mt-7 max-w-3xl font-display text-[2.55rem] leading-[1.06] font-medium tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.65rem] xl:text-[4.15rem]"
            >
              Product ownership that turns complex requirements into{' '}
              <em className="font-normal text-teal-300 italic">measurable outcomes.</em>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-200 sm:text-lg sm:leading-relaxed"
            >
              Product Owner and Business Analyst with 5+ years’ experience across FinTech,
              payments and SaaS, supported by an MSc in Data Analytics and applied
              machine-learning projects.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#case-studies"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-teal-300 px-6 py-3.5 text-sm font-semibold text-ink-950 transition-all hover:bg-teal-200 sm:justify-start"
              >
                View case studies
                <ArrowDownRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <ExternalLink
                href={profile.linkedin}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-teal-300/50 hover:bg-white/[0.06] hover:text-teal-200 sm:justify-start"
              >
                Connect on LinkedIn
              </ExternalLink>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-11 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-6"
            >
              <span className="font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase">
                Focus areas
              </span>
              <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                {profile.specialisms.map((specialism, index) => (
                  <li key={specialism} className="flex items-center gap-2.5 text-sm text-ink-200">
                    {index > 0 ? (
                      <span aria-hidden="true" className="size-1 rounded-full bg-teal-400/60" />
                    ) : null}
                    {specialism}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:col-span-5 lg:justify-end"
          >
            <HeroVisual />
          </motion.div>
        </div>

        <div className="mt-14 hidden items-center gap-3 lg:flex">
          <a
            href="#impact"
            className="group inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-ink-400 uppercase transition-colors hover:text-teal-300"
          >
            <span className="relative h-8 w-px overflow-hidden bg-white/15">
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-3 bg-teal-300"
                animate={reduceMotion ? undefined : { y: [-12, 32] }}
                transition={reduceMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
            Scroll to explore
            <ArrowUpRight aria-hidden="true" className="size-3 rotate-90" />
          </a>
        </div>
      </div>
    </section>
  )
}
