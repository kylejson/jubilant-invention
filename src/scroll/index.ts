import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initCraft } from './craft'
import { initOpening } from './opening'

const DESKTOP_MOTION = '(min-width: 64rem) and (prefers-reduced-motion: no-preference)'

export function initScroll() {
  gsap.registerPlugin(ScrollTrigger)

  // Animations created in this callback are reverted when the query stops matching
  gsap.matchMedia().add(DESKTOP_MOTION, () => {
    const root = document.documentElement
    root.classList.add('is-scrolly')

    initOpening()
    initCraft()

    return () => root.classList.remove('is-scrolly')
  })

  // Alegreya swaps in late and changes section heights, which moves trigger positions
  document.fonts.ready.then(() => ScrollTrigger.refresh())
}
