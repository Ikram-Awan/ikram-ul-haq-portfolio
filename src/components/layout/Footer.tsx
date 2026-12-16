import { ArrowUp, Mail } from 'lucide-react'
import { navLinks, profile } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { ExternalLink } from '../ui/ExternalLink'

const currentYear = new Date().getFullYear()

export function Footer() {
  const year = currentYear

  return (
    <footer className="on-dark border-t border-white/10 bg-ink-950 text-ink-300">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <a href="#top" className="inline-block font-display text-3xl font-semibold text-white">
              {profile.monogram}
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-300">
              Product Owner and Business Analyst turning complex FinTech, payments and SaaS
              requirements into clear specifications, aligned teams and measurable outcomes —
              supported by applied data analytics.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-medium tracking-[0.16em] text-teal-300 uppercase">
              Navigate
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-ink-200 transition-colors hover:text-teal-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-medium tracking-[0.16em] text-teal-300 uppercase">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 text-sm text-ink-200 transition-colors hover:text-teal-300"
                >
                  <Mail aria-hidden="true" className="size-4" />
                  {profile.email}
                </a>
              </li>
              <li>
                <ExternalLink
                  href={profile.linkedin}
                  className="inline-flex items-center gap-2.5 text-sm text-ink-200 transition-colors hover:text-teal-300"
                >
                  <LinkedinIcon aria-hidden="true" className="size-4" />
                  LinkedIn
                </ExternalLink>
              </li>
              <li>
                <ExternalLink
                  href={profile.github}
                  className="inline-flex items-center gap-2.5 text-sm text-ink-200 transition-colors hover:text-teal-300"
                >
                  <GithubIcon aria-hidden="true" className="size-4" />
                  GitHub
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-400">
            © {year} {profile.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-200 transition-colors hover:text-teal-300"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
