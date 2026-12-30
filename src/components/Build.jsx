import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)
window.addEventListener('load', () => ScrollTrigger.refresh())
document.addEventListener('load', (e) => e.target.tagName === 'IMG' && ScrollTrigger.refresh(), true)

// العناصر مخفية، ثم تظهر واحدًا بعد الآخر عند الوصول إليها: مخطط أولي ثم التصميم
export default function Build({ children, ...props }) {
  const root = useRef(null)
  useGSAP((context) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = gsap.utils.toArray('[data-tag]', root.current)
    gsap.set(items, { opacity: 0, y: 40 })
    const reveal = context.add('reveal', (batch) => batch.forEach((el, i) => {
      gsap.timeline({ delay: i * 0.22 })
        .call(() => el.classList.add('wire'))
        .to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' })
        .call(() => el.classList.remove('wire'), null, 0.3)
        .set(el, { clearProps: 'all' })
    }))
    ScrollTrigger.batch(items, { start: 'top 88%', once: true, onEnter: reveal })
    return () => items.forEach((el) => el.classList.remove('wire'))
  }, { scope: root })
  return <section ref={root} {...props}>{children}</section>
}
