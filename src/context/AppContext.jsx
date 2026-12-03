import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from '../data/ui'

const AppContext = createContext(null)

const THEME_KEY = 'mf.theme'
const LANG_KEY = 'mf.lang'

function readTheme() {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem(THEME_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function readLang() {
  if (typeof window === 'undefined') return 'fr'
  const saved = window.localStorage.getItem(LANG_KEY)
  if (saved === 'fr' || saved === 'en') return saved
  return (navigator.language || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr'
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(readTheme)
  const [lang, setLang] = useState(readLang)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem(THEME_KEY, theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0B0B0D' : '#F6F4EF')
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    window.localStorage.setItem(LANG_KEY, lang)
  }, [lang])

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme, lang, setLang, t: ui[lang] ?? ui.fr }),
    [theme, toggleTheme, lang],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}

/** Picks the right language variant out of a `{ fr, en }` shaped value. */
export function pick(value, lang) {
  if (value == null) return value
  if (typeof value === 'object' && !Array.isArray(value) && ('fr' in value || 'en' in value)) {
    return value[lang] ?? value.fr ?? value.en
  }
  return value
}
