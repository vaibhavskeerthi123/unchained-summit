import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const isPhone = () => window.matchMedia('(max-width: 820px)').matches
export { gsap, ScrollTrigger }

/** Every visit opens on the film, even if the browser remembers an older scroll position. */
export function openAtTop() {
  try { history.scrollRestoration = 'manual' } catch { /* not allowed in some frames */ }
  window.scrollTo(0, 0)
  const own = ['wheel', 'touchstart', 'keydown', 'pointerdown']
  const hold = () => { if (window.scrollY > 0) { lenis?.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0) } }
  const release = () => { window.removeEventListener('scroll', hold); own.forEach((e) => window.removeEventListener(e, release, true)) }
  window.addEventListener('scroll', hold, { passive: true })
  own.forEach((e) => window.addEventListener(e, release, { capture: true, passive: true }))
  setTimeout(release, 4000)
}

let lenis
export function startSmoothScroll() {
  if (reduced) return () => {}
  lenis = new Lenis({ lerp: 0.11, anchors: false })
  lenis.on('scroll', ScrollTrigger.update)
  const raf = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0)
  return () => { gsap.ticker.remove(raf); lenis.destroy(); lenis = null }
}
export const holdScroll = (on) => { if (lenis) on ? lenis.stop() : lenis.start() }
export function goTo(id) {
  const el = id === 'top' ? document.body : document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(id === 'top' ? 0 : el, { duration: 1.6, force: true })
  else el.scrollIntoView()
}
