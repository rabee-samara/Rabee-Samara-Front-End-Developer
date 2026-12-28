import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import Build from './Build'
import { Button } from './ui/button'
import photo from '../assets/hero.jpg'
import { CV_URL } from '../content'

export default function Hero({ t }) {
  return (
    <Build id="home" className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-10 px-5 py-10 md:grid-cols-[1.15fr_1fr]">
      <div className="flex flex-col items-start gap-5">
        <p data-tag="<Status />" className="flex items-center gap-2 text-ok"><span className="size-2.5 rounded-full bg-ok" />{t.status}</p>
        <h1 data-tag="<Name />" className="text-5xl font-bold leading-tight sm:text-7xl">{t.name}</h1>
        <h2 data-tag="<Role />" dir="ltr" className="text-2xl font-medium text-acc sm:text-3xl">Front-End Developer</h2>
        <p data-tag="<Intro />" className="max-w-xl text-lg leading-loose text-mut">{t.tag}</p>
        <div data-tag="<Actions />" className="flex flex-wrap gap-3">
          <Button href="#projects">{t.work}</Button>
          <Button href="#contact" variant="outline">{t.contact}</Button>
          <Button href={CV_URL} download="Rabee-Samara-CV.pdf" variant="outline">{t.cv}</Button>
        </div>
        <div data-tag="<Social />" className="flex gap-5 text-2xl text-mut">
          <a className="hover:text-acc" href="https://github.com/rabee-samara" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a className="hover:text-acc" href="https://www.linkedin.com/in/rabee-samara-a04940308" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>
      <div data-tag="<Photo />" className="justify-self-center">
        <img src={photo} alt={t.name} className="fade-edges w-full max-w-md" />
      </div>
    </Build>
  )
}
