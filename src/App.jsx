import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import { About, Projects, Skills, Contact } from './components/Sections'
import { content } from './content'

const read = (k, d) => { try { return localStorage.getItem(k) || d } catch { return d } }

export default function App() {
  const [lang, setLang] = useState(() => read('lang', 'ar'))
  const [theme, setTheme] = useState(() => read('theme', 'dark'))
  useEffect(() => {
    const h = document.documentElement
    h.lang = lang
    h.dir = lang === 'ar' ? 'rtl' : 'ltr'
    h.classList.toggle('dark', theme === 'dark')
    try { localStorage.setItem('lang', lang); localStorage.setItem('theme', theme) } catch {}
  }, [lang, theme])
  const t = content[lang]
  return (
    <>
      <Header t={t} dark={theme === 'dark'} onTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} onLang={() => setLang(lang === 'ar' ? 'en' : 'ar')} />
      <main><Hero t={t} /><Stats t={t} /><About t={t} /><Projects t={t} /><Skills t={t} /><Contact t={t} /></main>
    </>
  )
}
