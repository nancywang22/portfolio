import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import About from '../components/About'
import Contact from '../components/Contact'
import Hero from '../components/Hero'
import Projects from '../components/Projects'

export default function Home() {
  const { hash, key } = useLocation()

  // when arriving from another page (e.g. "back to the shelf"), jump to the #section
  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, key])

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Contact />
    </>
  )
}
