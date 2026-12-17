import About from './components/About'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import { profile } from './data'

const YEAR = new Date().getFullYear()

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="mx-auto flex max-w-6xl justify-between px-5 pb-10 font-mono text-[11px] text-muted sm:px-8">
        <span>
          © {YEAR} {profile.name.toLowerCase()}
        </span>
        <span>all rights reserved · do not copy this disc</span>
      </footer>
    </>
  )
}
