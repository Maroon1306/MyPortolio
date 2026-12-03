import { useCallback, useEffect, useState } from 'react'
import { AppProvider } from './context/AppContext'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechBand from './components/TechBand'
import About from './components/About'
import Expertise from './components/Expertise'
import Projects from './components/Projects'
import Career from './components/Career'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

export default function App() {
  const [ready, setReady] = useState(false)

  /* The preloader locks scrolling, so a deep link such as /#work never lands.
     Replay it once the intro is out of the way. */
  const handleReady = useCallback(() => setReady(true), [])

  useEffect(() => {
    if (!ready) return
    const id = window.location.hash.slice(1)
    if (!id) return
    const target = document.getElementById(id)
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }))
    }
  }, [ready])

  return (
    <AppProvider>
      <div className="grain" aria-hidden="true" />
      <Preloader onDone={handleReady} />
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <main id="main" className={ready ? '' : 'opacity-0'}>
        <Hero />
        <TechBand />
        <About />
        <Expertise />
        <Projects />
        <Career />
        <Services />
        <Contact />
      </main>

      <Footer />
      <FloatingActions />
    </AppProvider>
  )
}
