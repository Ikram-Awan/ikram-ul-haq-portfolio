import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { profile } from '../../data/portfolio'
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
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: 0.05 } },
  }
  const item = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] as const },
    },
  }

  return (
    <section id="top" aria-labelledby="hero-heading" className="on-dark relative min-h-[100svh] overflow-hidden bg-ink-950 text-white">
      <div aria-hidden="true" className="hero-grid absolute inset-0" />
      <div aria-hidden="true" className="absolute -top-32 right-0 size-[32rem] rounded-full bg-teal-500/[0.055] blur-3xl" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[90rem] flex-col px-5 pt-28 pb-8 sm:px-8 lg:px-12 xl:px-14 xl:pt-12 2xl:px-20">
        <div className="grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          <motion.div variants={container} initial="hidden" animate="show" className="relative z-10 lg:col-span-7">
            <motion.div variants={item} className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.16em] text-ink-300 uppercase">
              <span>{profile.role}</span>
              <span className="inline-flex items-center gap-1.5 text-ink-400">
                <MapPin aria-hidden="true" className="size-3" />
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              id="hero-heading"
              aria-label="Ikram Ul Haq"
              className="mt-8 font-display text-[clamp(4.25rem,10vw,8.75rem)] leading-[0.79] font-extrabold tracking-[-0.085em] text-white"
            >
              Ikram
              <span className="mt-[0.12em] block text-ink-400">Ul Haq</span>
            </motion.h1>

            <motion.p variants={item} className="mt-9 max-w-xl font-display text-2xl leading-[1.08] font-semibold tracking-[-0.04em] text-white sm:text-3xl">
              Complex products.<br />Made clear.
            </motion.p>
            <motion.p variants={item} className="mt-5 max-w-md text-sm leading-relaxed text-ink-300 sm:text-base">
              Product ownership and business analysis across FinTech and payments, backed by software engineering and data analytics.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-5">
              <a href="#case-studies" className="group inline-flex min-h-12 items-center gap-3 bg-paper-50 px-5 text-sm font-semibold text-ink-950 transition-colors hover:bg-white">
                Explore selected work
                <ArrowDown aria-hidden="true" className="size-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a href="#about" className="group inline-flex min-h-12 items-center gap-2 text-sm font-medium text-ink-200 transition-colors hover:text-white">
                Meet Ikram
                <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </motion.div>

          <motion.figure
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-[88%] max-w-[27rem] sm:w-full lg:col-span-5 lg:max-w-none"
          >
            <HeroVisual convergenceRef={convergenceRef} />
            <figcaption className="mx-auto flex max-w-105 items-center justify-between gap-4 border-t border-white/10 pt-3 font-mono text-[9px] tracking-[0.12em] text-ink-400 uppercase lg:max-w-none">
              <span>One connected delivery system</span>
              <span className="text-teal-300">Scroll to align</span>
            </figcaption>
          </motion.figure>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[9px] tracking-[0.13em] text-ink-400 uppercase" aria-label="Focus areas">
            {profile.specialisms.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a href="#impact" aria-label="Scroll to selected impact" className="hidden size-9 items-center justify-center border border-white/15 text-ink-300 transition-colors hover:border-white/40 hover:text-white sm:inline-flex">
            <ArrowDown aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
