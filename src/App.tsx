import { Hero } from './components/hero/Hero'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { BeyondWork } from './components/sections/BeyondWork'
import { CaseStudies } from './components/sections/CaseStudies'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Impact } from './components/sections/Impact'
import { WorkingWithEngineering } from './components/sections/WorkingWithEngineering'
import { Writing } from './components/sections/Writing'

export default function App() {
  return (
    <div className="min-h-screen bg-paper-50 text-slate-700">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-paper-50 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to main content
      </a>
      <Navbar />
      <div className="xl:pl-56">
        <main id="main-content">
          <Hero />
          <Impact />
          <About />
          <Experience />
          <CaseStudies />
          <WorkingWithEngineering />
          <Writing />
          <BeyondWork />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
