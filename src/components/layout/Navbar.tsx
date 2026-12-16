import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navLinks, profile } from '../../data/portfolio'
import { useActiveSection } from '../../hooks/useActiveSection'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { ExternalLink } from '../ui/ExternalLink'

const sectionIds = navLinks.map((link) => link.id)

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const activeSection = useActiveSection(sectionIds)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>('a')
    firstLink?.focus()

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

  const closeMenu = () => {
    document.body.style.overflow = ''
    setMenuOpen(false)
  }

  const onMobileNavClick = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault()
    document.body.style.overflow = ''
    setMenuOpen(false)
    window.setTimeout(() => {
      const target = document.getElementById(targetId)
      if (!target) return
      const headerOffset = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 140
      const top = targetId === 'top' ? 0 : target.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' })
      window.history.pushState(null, '', `#${targetId}`)
    }, 80)
  }

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'border-white/10 bg-ink-950/95 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12"
      >
        <a
          href="#top"
          onClick={(event) => {
            if (menuOpen) onMobileNavClick(event, 'top')
            else closeMenu()
          }}
          className="group inline-flex items-baseline gap-2 text-white"
          aria-label="Ikram Ul Haq — back to top"
        >
          <span className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap">
            {profile.monogram}
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.18em] whitespace-nowrap text-ink-400 uppercase transition-colors group-hover:text-teal-300 2xl:inline">
            Product · Delivery · Data
          </span>
        </a>

        <ul className="hidden items-center gap-4 xl:flex 2xl:gap-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.id} className="relative">
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative flex items-baseline gap-1.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive ? 'text-teal-300' : 'text-ink-200 hover:text-white'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tabular transition-colors ${
                      isActive ? 'text-teal-300/80' : 'text-ink-400 group-hover:text-ink-300'
                    }`}
                  >
                    {link.index}
                  </span>
                  {link.label}
                  {isActive && !reduceMotion ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute -bottom-0.5 left-0 h-px w-full bg-teal-300"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : isActive ? (
                    <span className="absolute -bottom-0.5 left-0 h-px w-full bg-teal-300" />
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 whitespace-nowrap 2xl:flex">
            <span className="relative flex size-2">
              <span
                aria-hidden="true"
                className="absolute inline-flex size-full rounded-full bg-teal-300 motion-safe:animate-pulse-dot"
              />
              <span className="relative inline-flex size-2 rounded-full bg-teal-400" />
            </span>
            <span className="font-mono text-[11px] tracking-wide text-ink-200">
              {profile.location}
            </span>
          </div>

          <a
            href="#contact"
            className="hidden min-h-11 items-center gap-1.5 rounded-full bg-teal-300 px-4.5 py-2 text-sm font-semibold whitespace-nowrap text-ink-950 transition-colors hover:bg-teal-200 xl:inline-flex"
          >
            Get in touch
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex size-11 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:bg-white/5 xl:hidden"
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-ink-950 xl:hidden"
          >
            <div className="h-[calc(100svh-4.5rem)] overflow-y-auto px-5 py-6 sm:px-8">
              <ul className="divide-y divide-white/8">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(event) => onMobileNavClick(event, link.id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex items-baseline gap-4 py-4 text-xl font-medium transition-colors ${
                          isActive ? 'text-teal-300' : 'text-white hover:text-teal-200'
                        }`}
                      >
                        <span className="font-mono text-xs text-ink-400 tabular">{link.index}</span>
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6">
                <a
                  href={`mailto:${profile.email}`}
                  onClick={closeMenu}
                  className="inline-flex items-center gap-3 text-sm text-ink-200 hover:text-teal-300"
                >
                  <Mail aria-hidden="true" className="size-4 text-teal-300" />
                  {profile.email}
                </a>
                <div className="flex items-center gap-5 pt-1">
                  <ExternalLink
                    href={profile.linkedin}
                    className="inline-flex items-center gap-2 text-sm text-ink-200 hover:text-teal-300"
                  >
                    <LinkedinIcon aria-hidden="true" className="size-4 text-teal-300" />
                    LinkedIn
                  </ExternalLink>
                  <ExternalLink
                    href={profile.github}
                    className="inline-flex items-center gap-2 text-sm text-ink-200 hover:text-teal-300"
                  >
                    <GithubIcon aria-hidden="true" className="size-4 text-teal-300" />
                    GitHub
                  </ExternalLink>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
