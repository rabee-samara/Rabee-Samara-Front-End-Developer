import { Card } from './ui/card'
const move = (e) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = e.currentTarget, r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
  el.style.transform = `perspective(600px) rotateX(${(0.5 - y) * 16}deg) rotateY(${(x - 0.5) * 16}deg)`
  el.style.setProperty('--x', x * 100 + '%')
  el.style.setProperty('--y', y * 100 + '%')
}
const reset = (e) => { e.currentTarget.style.transform = '' }
export default function TiltCard({ icon: Icon, label, color }) {
  return (
    <Card onPointerMove={move} onPointerLeave={reset} onPointerUp={reset} onPointerCancel={reset} style={{ '--c': color }}
      className="group relative flex h-full flex-col items-center gap-3 overflow-hidden transition duration-150 hover:shadow-2xl hover:shadow-(color:--c)/40">
      <span className="absolute inset-0 opacity-0 transition group-hover:opacity-25 bg-[radial-gradient(circle_at_var(--x)_var(--y),var(--c),transparent_65%)]" />
      <Icon aria-hidden="true" className="relative text-5xl text-mut transition duration-300 group-hover:-translate-y-1 group-hover:scale-125 group-hover:-rotate-6 group-hover:text-(--c)" />
      <span dir="ltr" className="relative text-sm">{label}</span>
    </Card>
  )
}
