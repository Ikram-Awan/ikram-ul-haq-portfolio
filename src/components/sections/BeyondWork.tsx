import { Reveal } from '../ui/Reveal'

const interests = ['History', 'World affairs', 'Good books', 'Storytelling']

const activities = [
  {
    id: 'paksoc',
    title: 'Event Coordinator',
    organisation: 'Brighton PakSoc',
    place: 'University of Brighton',
    discipline: 'Community & events',
  },
  {
    id: 'dramatics-president',
    title: 'President',
    organisation: 'Garrison Dramatic Society',
    place: 'Lahore Garrison University',
    discipline: 'Leadership & theatre',
  },
  {
    id: 'scriptwriter-director',
    title: 'Scriptwriter & Director',
    organisation: 'Stories for the stage',
    place: 'Creative practice',
    discipline: 'Writing & direction',
  },
  {
    id: 'robotics',
    title: 'Core Member',
    organisation: 'Garrison Engineering & Robotics Society',
    place: 'Lahore Garrison University',
    discipline: 'Engineering & robotics',
  },
] as const

export function BeyondWork() {
  return (
    <section id="beyond-work" aria-labelledby="beyond-work-heading" className="border-y border-paper-300 bg-paper-200 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12 xl:px-14 2xl:px-20">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-[10px] tracking-[0.18em] text-slate-600 uppercase">05 / Beyond work</p>
              <h2 id="beyond-work-heading" className="mt-5 max-w-3xl font-display text-4xl leading-[0.98] font-bold tracking-[-0.055em] text-slate-900 sm:text-5xl">Not everything belongs<br />in a backlog.</h2>
            </div>
            <div className="self-end lg:col-span-4">
              <p className="max-w-sm text-sm leading-relaxed text-slate-700">A student of history, a wonderer and an explorer of good books. I enjoy the moments where leadership, creativity and curiosity meet.</p>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2" aria-label="Personal interests">
                {interests.map((interest) => <li key={interest} className="font-mono text-[9px] tracking-wide text-slate-600 uppercase">{interest}</li>)}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid border-t border-l border-paper-300 sm:grid-cols-2">
          {activities.map((activity, index) => (
            <Reveal key={activity.id} delay={index * 0.05}>
              <article className="group relative min-h-56 border-r border-b border-paper-300 p-6 transition-colors duration-300 hover:bg-ink-950 sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <span className="font-mono text-[10px] text-slate-600 tabular group-hover:text-ink-400">0{index + 1}</span>
                  <span aria-hidden="true" className="mt-2 h-px w-7 bg-paper-300 transition-all group-hover:w-12 group-hover:bg-white/50" />
                </div>
                <p className="mt-9 font-mono text-[9px] tracking-[0.15em] text-slate-600 uppercase group-hover:text-ink-400">{activity.discipline}</p>
                <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-slate-900 group-hover:text-white">{activity.title}</h3>
                <p className="mt-2 text-sm font-medium text-slate-700 group-hover:text-ink-200">{activity.organisation}</p>
                <p className="mt-1 text-xs text-slate-600 group-hover:text-ink-400">{activity.place}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
