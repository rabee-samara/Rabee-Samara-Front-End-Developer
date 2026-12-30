import { useState } from 'react'
import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaBootstrap, FaGitAlt, FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa6'
import { SiTailwindcss, SiShadcnui, SiMui } from 'react-icons/si'
import Build from './Build'
import TiltCard from './TiltCard'
import Logo from './Logo'
import Art from './Art'
import { Button } from './ui/button'
import { Card } from './ui/card'
import about from '../assets/about.jpg'
import nexora from '../assets/nexora.webp'
import snap from '../assets/snap.webp'
import saib from '../assets/saib.webp'
import rawasi from '../assets/rawasi.webp'
import hallaj from '../assets/hallaj.webp'

const EMAIL = 'rabeesamara94@gmail.com'
const FORM_URL = 'https://formspree.io/f/xvkrdnrr'
const wrap = 'mx-auto max-w-6xl scroll-mt-24 px-5 py-16'
const H = ({ children }) => <h2 data-tag="<Title />" className="mb-8 text-3xl font-bold sm:text-4xl">{children}</h2>

export function About({ t }) {
  return (
    <>
      <Build id="about" className={wrap + ' grid items-center gap-10 md:grid-cols-2'}>
        <div data-tag="<Photo />"><img src={about} alt={t.name} loading="lazy" className="fade-edges mx-auto w-full max-w-sm" /></div>
        <div><H>{t.aboutT}</H><p data-tag="<About />" className="text-lg leading-loose text-mut">{t.about}</p></div>
      </Build>
      <Build className={wrap}>
        <H>{t.expT}</H>
        <div className="grid gap-4 md:grid-cols-3">
          {t.exp.map(([role, place, date]) => (
            <div key={role} data-tag="<Experience />"><Card className="h-full"><h3 className="font-bold">{role}</h3><p className="mt-2 text-mut">{place}</p><p className="mt-2 text-sm text-acc">{date}</p></Card></div>
          ))}
        </div>
      </Build>
      <Build className={wrap}>
        <H>{t.doT}</H>
        <ul className="flex flex-wrap justify-center gap-4">
          {t.do.map((x, i) => (
            <li key={x} data-tag="<Service />" className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]">
              <Card className="group flex h-full flex-col gap-4 overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-acc/30">
                <Art i={i} />
                <p className="text-center leading-relaxed">{x}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Build>
    </>
  )
}

const projects = [
  ['Nexora', nexora, 'nexora-ebon-rho-89', 'Nexora', 'React · React Router · Tailwind CSS'],
  ['Snapaholic Shop', snap, 'snapaholic-shop', 'snapaholic_shop', 'React · Tailwind CSS'],
  ['SAIB 2025', saib, 'saib-2025', 'Saib-2025', 'React · Tailwind CSS · Framer Motion'],
  ['Rawasi', rawasi, 'rawasi-eight', 'Rawasi', 'React · Tailwind CSS'],
  ['Al Hallaj Sweets', hallaj, 'alhlaj-sweet', 'Alhlaj-Sweet', 'React · Tailwind CSS'],
]

export function Projects({ t }) {
  return (
    <div id="projects" className="scroll-mt-24">
      <Build className="mx-auto max-w-6xl px-5 pt-16"><H>{t.projT}</H></Build>
      {projects.map(([name, img, live, repo, tech], i) => (
        <Build key={name} className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-2">
          <div data-tag="<Preview />" className={i % 2 ? 'md:order-2' : ''}><img src={img} alt={name} loading="lazy" className="fade-edges w-full transition duration-500 hover:scale-105" /></div>
          <div className="flex flex-col items-start gap-4">
            <h3 data-tag="<Name />" dir="ltr" className="text-2xl font-bold">{name}</h3>
            <p data-tag="<Description />" className="leading-loose text-mut">{t.desc[i]}</p>
            <p data-tag="<Stack />" dir="ltr" className="text-sm text-acc">{tech}</p>
            <div data-tag="<Links />" className="flex gap-3">
              <Button href={`https://${live}.vercel.app/`} target="_blank" rel="noreferrer">{t.live}</Button>
              <Button variant="outline" href={`https://github.com/rabee-samara/${repo}`} target="_blank" rel="noreferrer"><FaGithub /> GitHub</Button>
            </div>
          </div>
        </Build>
      ))}
    </div>
  )
}

const skills = [
  [[FaReact, 'React', '#22d3ee'], [FaJs, 'JavaScript', '#eab308'], [FaHtml5, 'HTML', '#e34f26'], [FaCss3Alt, 'CSS', '#2965f1'], [SiTailwindcss, 'Tailwind CSS', '#06b6d4']],
  [[SiShadcnui, 'shadcn/ui', '#64748b'], [SiMui, 'Material UI', '#007fff'], [FaBootstrap, 'Bootstrap', '#7952b3']],
  [[FaGitAlt, 'Git', '#f05032'], [FaGithub, 'GitHub', '#8b5cf6']],
]

export function Skills({ t }) {
  return (
    <Build id="skills" className={wrap}>
      <H>{t.skillsT}</H>
      {skills.map((group, i) => (
        <div key={i} className="mb-8">
          <h3 className="mb-4 text-mut">{t.groups[i]}</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {group.map(([icon, label, color]) => <div key={label} data-tag="<Skill />"><TiltCard icon={icon} label={label} color={color} /></div>)}
          </div>
        </div>
      ))}
    </Build>
  )
}

export function Contact({ t }) {
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true)).catch(() => {})
  const [status, setStatus] = useState('')
  const send = async (e) => {
    e.preventDefault()
    const form = e.target
    setStatus('sending')
    try {
      const res = await fetch(FORM_URL, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(res.status)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }
  const field = 'w-full rounded-xl border border-mut/40 bg-bg p-3 focus:border-acc focus:outline-none'
  return (
    <>
      <Build id="contact" className={wrap}>
        <H>{t.contactT}</H>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-4">
              {[[FaEnvelope, t.email, '#22d3ee', `mailto:${EMAIL}`], [FaLinkedin, 'LinkedIn', '#0a66c2', 'https://www.linkedin.com/in/rabee-samara-a04940308'], [FaGithub, 'GitHub', '#8b5cf6', 'https://github.com/rabee-samara']].map(([icon, label, color, url]) => (
                <div key={label} data-tag="<Link />"><a href={url} target="_blank" rel="noreferrer" className="block h-full"><TiltCard icon={icon} label={label} color={color} /></a></div>
              ))}
            </div>
            <div data-tag="<Actions />" className="flex flex-wrap gap-3">
              <Button href="https://wa.me/963936472116" target="_blank" rel="noreferrer"><FaWhatsapp />{t.wa}</Button>
              <Button variant="outline" onClick={copy}>{copied ? t.copied : t.copy}</Button>
            </div>
          </div>
          <div data-tag="<Form />">
            <form onSubmit={send} className="flex flex-col gap-3">
              <input name="name" required placeholder={t.fname} aria-label={t.fname} className={field} />
              <input name="email" type="email" required placeholder={t.email} aria-label={t.email} className={field} />
              <textarea name="message" required rows="5" placeholder={t.msg} aria-label={t.msg} className={field} />
              <Button type="submit" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.send}</Button>
              <p role="status" className={status === 'failed' ? 'text-red-500' : 'text-ok'}>{status === 'sent' ? t.sent : status === 'failed' ? t.failed : ''}</p>
            </form>
          </div>
        </div>
      </Build>
      <footer className="flex flex-col items-center gap-2 border-t border-line py-8 text-mut"><Logo /><p>{t.name} · {new Date().getFullYear()}</p></footer>
    </>
  )
}
