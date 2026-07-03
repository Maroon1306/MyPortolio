import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Services from './components/Services'
import Statistics from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [theme, setTheme] = useState('light')
  const [lang, setLang] = useState('en')

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    const savedLang = localStorage.getItem('language') || 'en'
    setTheme(savedTheme)
    setLang(savedLang)
    
    const htmlEl = document.documentElement
    htmlEl.setAttribute('data-theme', savedTheme)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const changeLanguage = (newLang) => {
    setLang(newLang)
    localStorage.setItem('language', newLang)
  }

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme}
        currentLang={lang}
        changeLanguage={changeLanguage}
      />
      <main>
        <Hero lang={lang} theme={theme} />
        <About lang={lang} theme={theme} />
        <Skills lang={lang} theme={theme} />
        <Experience lang={lang} theme={theme} />
        <Projects lang={lang} theme={theme} />
        <Services lang={lang} theme={theme} />
        <Statistics lang={lang} theme={theme} />
        <Contact lang={lang} theme={theme} />
      </main>
      <Footer lang={lang} theme={theme} />
    </div>
  )
}

export default App
