import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Build from './Build'
import { Card } from './ui/card'

// سنوات الخبرة في تطوير الواجهات
const FRONTEND_YEARS = 2

function Count({ to }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const n = { v: 0 }
    gsap.to(n, { v: to, duration: 1.6, ease: 'power1.out', scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true }, onUpdate: () => { ref.current.textContent = Math.round(n.v) } })
  }, { dependencies: [to] })
  return <span ref={ref}>{to}</span>
}

export default function Stats({ t }) {
  const items = [[FRONTEND_YEARS, t.stats.years], [5, t.stats.projects], [10, t.stats.tools], [2, t.stats.langs]]
  return (
    <Build className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-wrap justify-center gap-4">
        {items.map(([n, label]) => (
          <div key={label} data-tag="<Counter />" className="min-w-40 flex-1">
            <Card className="h-full text-center"><p dir="ltr" className="text-5xl font-bold text-acc"><Count to={n} /></p><p className="mt-2 text-mut">{label}</p></Card>
          </div>
        ))}
      </div>
    </Build>
  )
}
