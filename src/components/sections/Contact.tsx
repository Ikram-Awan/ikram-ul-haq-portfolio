import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { ExternalLink } from '../ui/ExternalLink'
import { Reveal } from '../ui/Reveal'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="on-dark relative overflow-hidden bg-ink-950 py-20 text-white sm:py-24 lg:py-28">
      <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12 xl:px-14 2xl:px-20">
        <Reveal>
          <p className="font-mono text-[10px] tracking-[0.18em] text-ink-400 uppercase">06 / Contact</p>
          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 id="contact-heading" className="max-w-4xl font-display text-5xl leading-[0.92] font-bold tracking-[-0.065em] text-white sm:text-6xl lg:text-7xl">Have a problem<br />worth untangling?</h2>
              <p className="mt-7 max-w-md text-sm leading-relaxed text-ink-300 sm:text-base">I’m always interested in thoughtful product work, complex systems and good conversations.</p>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <a href={`mailto:${profile.email}`} className="group inline-flex min-h-13 items-center gap-3 bg-paper-50 px-5 text-sm font-semibold break-all text-ink-950 transition-colors hover:bg-white">
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                {profile.email}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <p className="mt-5 flex items-center gap-2 font-mono text-[10px] text-ink-400"><MapPin aria-hidden="true" className="size-3.5" />{profile.location}</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid border-t border-white/15 sm:grid-cols-2">
          <ExternalLink href={profile.linkedin} showIcon={false} className="group flex min-h-20 items-center gap-4 border-b border-white/15 text-ink-200 transition-colors hover:text-white sm:border-r">
            <LinkedinIcon aria-hidden="true" className="size-5" />
            <span className="text-sm font-semibold">LinkedIn</span>
            <ArrowUpRight aria-hidden="true" className="ml-auto size-4 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:mr-6" />
          </ExternalLink>
          <ExternalLink href={profile.github} showIcon={false} className="group flex min-h-20 items-center gap-4 border-b border-white/15 text-ink-200 transition-colors hover:text-white sm:pl-6">
            <GithubIcon aria-hidden="true" className="size-5" />
            <span className="text-sm font-semibold">GitHub</span>
            <ArrowUpRight aria-hidden="true" className="ml-auto size-4 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </ExternalLink>
        </div>
      </div>
    </section>
  )
}
