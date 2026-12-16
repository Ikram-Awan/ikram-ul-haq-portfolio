import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/hero/Hero'
import { JourneyBar } from './components/journey/JourneyBar'
import { About } from './components/sections/About'
import { CaseStudies } from './components/sections/CaseStudies'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Impact } from './components/sections/Impact'
import { OutcomesAndRecap } from './components/sections/OutcomesAndRecap'
import { Skills } from './components/sections/Skills'
import { WorkingWithEngineering } from './components/sections/WorkingWithEngineering'
import { Writing } from './components/sections/Writing'

export default function App() {
  return (
    <div className="min-h-screen bg-paper-50 text-slate-700">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-teal-300 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink-950 focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar />
      <JourneyBar />
      <main id="main-content">
        <Hero />
        <Impact />
        <About />
        <WorkingWithEngineering />
        <Experience />
        <CaseStudies />
        <Writing />
        <Skills />
        <Education />
        <OutcomesAndRecap />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
