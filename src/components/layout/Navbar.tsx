import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/portfolio'
import { useActiveSection } from '../../hooks/useActiveSection'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { ExternalLink } from '../ui/ExternalLink'

const navLinks = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'case-studies', label: 'Projects', index: '03' },
  { id: 'writing', label: 'Writing', index: '04' },
  { id: 'beyond-work', label: 'Beyond Work', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
] as const

const sectionIds = navLinks.map((link) => link.id)

function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center ${compact ? 'gap-2' : 'gap-3'}`}>
      <ExternalLink
        href={profile.linkedin}
        showIcon={false}
        aria-label="Ikram Ul Haq on LinkedIn"
        className="inline-flex size-10 items-center justify-center border border-white/15 text-ink-300 transition-colors hover:border-white/40 hover:text-white"
      >
        <LinkedinIcon aria-hidden="true" className="size-4" />
      </ExternalLink>
      <ExternalLink
        href={profile.github}
        showIcon={false}
        aria-label="Ikram Ul Haq on GitHub"
        className="inline-flex size-10 items-center justify-center border border-white/15 text-ink-300 transition-colors hover:border-white/40 hover:text-white"
      >
        <GithubIcon aria-hidden="true" className="size-4" />
      </ExternalLink>
    </div>
  )
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const activeSection = useActiveSection(sectionIds)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab' || !menuRef.current || !toggleRef.current) return

      const focusable = [
        toggleRef.current,
        ...Array.from(menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')),
      ]
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey && active === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    const mediaQuery = window.matchMedia('(min-width: 1280px)')
    const onResize = () => {
      if (mediaQuery.matches) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    mediaQuery.addEventListener('change', onResize)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      mediaQuery.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  const onMobileNavClick = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault()
    document.body.style.overflow = ''
    setMenuOpen(false)
    window.setTimeout(() => {
      const target = document.getElementById(targetId)
      if (!target) return
      const headerOffset =
        Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 76
      const top =
        targetId === 'top'
          ? 0
          : target.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' })
      window.history.pushState(null, '', `#${targetId}`)
    }, 80)
  }

  return (
    <>
      <aside className="on-dark fixed inset-y-0 left-0 z-50 hidden w-56 flex-col border-r border-white/10 bg-ink-950 text-white xl:flex">
        <a href="#top" className="group block border-b border-white/10 px-7 py-8" aria-label="Ikram Ul Haq — back to top">
          <span className="block font-display text-[1.65rem] leading-[0.98] font-bold tracking-[-0.055em] text-white">
            Ikram<br />Ul Haq
          </span>
          <span className="mt-5 block font-mono text-[9px] leading-relaxed tracking-[0.14em] text-ink-400 uppercase transition-colors group-hover:text-white">
            Product · Business · Data
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex-1 px-4 py-8">
          <ul className="space-y-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative flex min-h-12 items-center gap-4 px-3 py-3 text-sm transition-colors ${
                      isActive ? 'bg-white/[0.07] text-white' : 'text-ink-400 hover:text-white'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId={reduceMotion ? undefined : 'desktop-nav-marker'}
                        className="absolute inset-y-2 left-0 w-px bg-white"
                      />
                    ) : null}
                    <span className={`font-mono text-[9px] tabular ${isActive ? 'text-white' : 'text-ink-700'}`}>
                      {link.index}
                    </span>
                    <span>{link.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={`ml-auto size-3.5 transition-all ${isActive ? 'opacity-100' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'}`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-white/10 px-7 py-6">
          <p className="flex items-center gap-2 font-mono text-[10px] text-ink-300">
            <span className="size-1.5 rounded-full bg-teal-400" />
            {profile.location}
          </p>
          <div className="mt-5"><SocialLinks compact /></div>
        </div>
      </aside>

      <header className="on-dark fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink-950/95 text-white backdrop-blur-lg xl:hidden">
        <nav aria-label="Primary navigation" className="flex h-16 items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            onClick={(event) => {
              if (menuOpen) onMobileNavClick(event, 'top')
            }}
            className="font-display text-xl font-bold tracking-[-0.045em] text-white"
            aria-label="Ikram Ul Haq — back to top"
          >
            {profile.name}
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex size-11 items-center justify-center border border-white/15 text-white transition-colors hover:bg-white/5"
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="mobile-menu"
              ref={menuRef}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
              className="absolute inset-x-0 top-full h-[calc(100svh-4rem)] overflow-y-auto bg-ink-950 xl:hidden"
            >
              <div className="flex min-h-full flex-col px-5 py-7 sm:px-8">
                <ul className="border-t border-white/10">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.id
                    return (
                      <li key={link.id} className="border-b border-white/10">
                        <a
                          href={`#${link.id}`}
                          onClick={(event) => onMobileNavClick(event, link.id)}
                          aria-current={isActive ? 'location' : undefined}
                          className={`flex min-h-14 items-center gap-5 py-4 text-2xl font-medium tracking-tight ${isActive ? 'text-white' : 'text-ink-300'}`}
                        >
                          <span className="font-mono text-[10px] text-ink-700 tabular">{link.index}</span>
                          {link.label}
                          <ArrowUpRight aria-hidden="true" className="ml-auto size-4 text-ink-700" />
                        </a>
                      </li>
                    )
                  })}
                </ul>
                <div className="mt-auto flex items-end justify-between gap-6 pt-10">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-ink-400 uppercase">{profile.location}</p>
                    <a href={`mailto:${profile.email}`} className="mt-2 block text-sm text-white">{profile.email}</a>
                  </div>
                  <SocialLinks compact />
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  )
}
