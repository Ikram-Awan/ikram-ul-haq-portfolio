import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { ExternalLink } from '../ui/ExternalLink'
import { Reveal } from '../ui/Reveal'

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-dark relative overflow-hidden border-t border-white/10 bg-ink-950 py-20 text-white sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="grid-dark mask-fade-edges absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-teal-500/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.16em] text-teal-300 uppercase">
                <span className="tabular">09</span>
                <span aria-hidden="true" className="h-px w-8 bg-teal-300/50" />
                <span>Contact</span>
              </p>
              <h2
                id="contact-heading"
                className="mt-6 max-w-2xl font-display text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
              >
                Let’s discuss your next{' '}
                <em className="font-normal text-teal-300 italic">product challenge.</em>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-200 sm:text-lg">
                I’m interested in Product Owner, Business Analyst and product-focused analytics
                opportunities across FinTech, payments and digital products. The best way to reach
                me is by email or LinkedIn.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-3 rounded-full bg-teal-300 px-6 py-3.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-teal-200 sm:text-base"
                >
                  <Mail aria-hidden="true" className="size-4.5" />
                  {profile.email}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
              <p className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-ink-300">
                <MapPin aria-hidden="true" className="size-4 text-teal-300" />
                Based in {profile.location}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                <li>
                  <ExternalLink
                    href={profile.linkedin}
                    showIcon={false}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-teal-300"
                  >
                    <span className="flex items-center gap-4">
                      <LinkedinIcon aria-hidden="true" className="size-5 text-teal-300" />
                      <span>
                        <span className="block text-base font-semibold text-white group-hover:text-teal-200">
                          LinkedIn
                        </span>
                        <span className="mt-0.5 block text-xs text-ink-400">
                          Professional experience and recommendations
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4.5 text-ink-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-300"
                    />
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink
                    href={profile.github}
                    showIcon={false}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-teal-300"
                  >
                    <span className="flex items-center gap-4">
                      <GithubIcon aria-hidden="true" className="size-5 text-teal-300" />
                      <span>
                        <span className="block text-base font-semibold text-white group-hover:text-teal-200">
                          GitHub
                        </span>
                        <span className="mt-0.5 block text-xs text-ink-400">
                          Applied analytics and dissertation projects
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4.5 text-ink-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-300"
                    />
                  </ExternalLink>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
