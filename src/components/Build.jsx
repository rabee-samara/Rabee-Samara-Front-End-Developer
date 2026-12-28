import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// "من الكود للواجهة": كل عنصر عليه data-tag يظهر كمخطط أولي ثم يُبنى، مرة واحدة
export default function Build({ children, ...props }) {
  const root = useRef(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = gsap.utils.toArray('[data-tag]', root.current)
    items.forEach((el) => el.classList.add('wire'))
    const tl = gsap.timeline({ delay: 0.7, scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } })
    items.forEach((el, i) => {
      tl.call(() => el.classList.remove('wire'), null, i * 0.16)
      tl.fromTo(el, { opacity: 0.3, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', immediateRender: false, clearProps: 'all' }, i * 0.16)
    })
    return () => items.forEach((el) => el.classList.remove('wire'))
  }, { scope: root })
  return <section ref={root} {...props}>{children}</section>
}
