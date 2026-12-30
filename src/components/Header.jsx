import { useState } from 'react'
import { LuSun, LuMoon } from 'react-icons/lu'
import Logo from './Logo'
import { Button } from './ui/button'
import { ids } from '../content'

export default function Header({ t, dark, onTheme, onLang }) {
  const [open, setOpen] = useState(false)
  const isArabic = t.other !== 'ع' // الزر يعرض اللغة التي سينتقل إليها
  const links = t.nav.map((label, i) => (
    <a key={ids[i]} href={'#' + ids[i]} onClick={() => setOpen(false)} className="py-2 text-mut hover:text-acc">{label}</a>
  ))
  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3 px-5">
        <a href="#home"><Logo /></a>
        <nav className="hidden gap-8 md:flex">{links}</nav>
        <div className="flex gap-2">
          <button type="button" onClick={onLang} aria-label={isArabic ? 'Switch to English' : 'التبديل إلى العربية'} title={isArabic ? 'English' : 'العربية'}
            className="relative grid size-10 cursor-pointer place-items-center overflow-hidden rounded-full border border-mut/30 font-bold text-acc shadow-md shadow-acc/10 transition hover:border-acc hover:shadow-acc/40">
            <span aria-hidden="true" className={`absolute text-sm transition duration-500 ${isArabic ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`}>EN</span>
            <span aria-hidden="true" className={`absolute text-xl leading-none transition duration-500 ${isArabic ? '-rotate-90 scale-0' : 'rotate-0 scale-100'}`}>ع</span>
          </button>
          <button type="button" onClick={onTheme} aria-label={dark ? t.light : t.dark} title={dark ? t.light : t.dark}
            className="relative grid size-10 cursor-pointer place-items-center overflow-hidden rounded-full border border-mut/30 text-xl shadow-md shadow-acc/10 transition hover:border-acc hover:shadow-acc/40">
            <LuSun aria-hidden="true" className={`absolute text-amber-400 transition duration-500 ${dark ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`} />
            <LuMoon aria-hidden="true" className={`absolute text-acc transition duration-500 ${dark ? '-rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
          </button>
          <Button variant="outline" size="sm" className="md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{t.menu}</Button>
        </div>
      </div>
      {open && <nav className="flex flex-col px-5 pb-4 md:hidden">{links}</nav>}
    </header>
  )
}
