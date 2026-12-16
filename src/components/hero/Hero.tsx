import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { profile } from '../../data/portfolio'
import { ExternalLink } from '../ui/ExternalLink'
import { HeroVisual } from './HeroVisual'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const convergenceRef = useRef(0)

  useEffect(() => {
    if (reduceMotion) {
      convergenceRef.current = 0.4
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const range = Math.max(320, window.innerHeight * 0.68)
      convergenceRef.current = Math.min(1, Math.max(0, window.scrollY / range))
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [reduceMotion])

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.08, delayChildren: 0.06 },
    },
  }

  const item = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] as const },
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
        className="absolute top-0 bottom-0 left-[8.333%] hidden w-px bg-white/5 xl:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-32 pb-14 sm:px-8 sm:pt-36 lg:px-12 lg:pt-40 lg:pb-18">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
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
              className="mt-6 max-w-3xl font-display text-[2.5rem] leading-[1.06] font-medium tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.5rem] xl:text-[3.95rem]"
            >
              Product ownership that turns complex requirements into{' '}
              <em className="font-normal text-teal-300 italic">measurable outcomes.</em>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-200 sm:text-lg sm:leading-relaxed"
            >
              {profile.heroSummary}
            </motion.p>

            <motion.p
              variants={item}
              className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] tracking-wide text-teal-200/90 sm:text-xs"
              aria-label={`Technical capabilities: ${profile.technicalCapabilities.join(', ')}`}
            >
              {profile.technicalCapabilities.map((capability, index) => (
                <span key={capability} className="inline-flex items-center gap-2.5">
                  {capability}
                  {index < profile.technicalCapabilities.length - 1 ? (
                    <span aria-hidden="true" className="text-ink-500">·</span>
                  ) : null}
                </span>
              ))}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#case-studies"
                className="group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-teal-300 px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-teal-200 sm:justify-start"
              >
                View case studies
                <ArrowDownRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <ExternalLink
                href={profile.linkedin}
                className="group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-teal-300/50 hover:bg-white/[0.06] hover:text-teal-200 sm:justify-start"
              >
                Connect on LinkedIn
              </ExternalLink>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-5"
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

          <motion.figure
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center lg:col-span-5 lg:items-end"
          >
            <HeroVisual convergenceRef={convergenceRef} />
            <figcaption className="mt-1 w-full max-w-105 border-t border-white/10 pt-3 lg:max-w-none">
              <span className="block font-mono text-[9px] tracking-[0.16em] text-ink-400 uppercase">
                From separated signals to one delivery system
              </span>
              <span className="mt-1.5 block font-mono text-[10px] leading-relaxed text-teal-200/80">
                Discovery → Requirements → Design → Engineering → Outcomes
              </span>
            </figcaption>
          </motion.figure>
        </div>

        <div className="mt-10 hidden items-center gap-3 lg:flex">
          <a
            href="#impact"
            className="group inline-flex min-h-11 items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-ink-400 uppercase transition-colors hover:text-teal-300"
          >
            <span className="relative h-8 w-px overflow-hidden bg-white/15">
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-3 bg-teal-300"
                animate={reduceMotion ? undefined : { y: [-12, 32] }}
                transition={reduceMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
            Scroll to connect the system
            <ArrowUpRight aria-hidden="true" className="size-3 rotate-90" />
          </a>
        </div>
      </div>
    </section>
  )
}
