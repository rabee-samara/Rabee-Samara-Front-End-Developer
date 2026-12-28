import { useState } from 'react'
import Logo from './Logo'
import { Button } from './ui/button'
import { ids } from '../content'

export default function Header({ t, dark, onTheme, onLang }) {
  const [open, setOpen] = useState(false)
  const links = t.nav.map((label, i) => (
    <a key={ids[i]} href={'#' + ids[i]} onClick={() => setOpen(false)} className="py-2 text-mut hover:text-acc">{label}</a>
  ))
  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3 px-5">
        <a href="#home"><Logo /></a>
        <nav className="hidden gap-8 md:flex">{links}</nav>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onLang}>{t.other}</Button>
          <Button variant="outline" size="sm" onClick={onTheme}>{dark ? t.light : t.dark}</Button>
          <Button variant="outline" size="sm" className="md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{t.menu}</Button>
        </div>
      </div>
      {open && <nav className="flex flex-col px-5 pb-4 md:hidden">{links}</nav>}
    </header>
  )
}
