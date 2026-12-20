import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initCraft } from './craft'
import { loadAhead } from './loadAhead'
import { initMobileHero } from './mobileHero'
import { initOpening } from './opening'

const DESKTOP_MOTION = '(min-width: 64rem) and (prefers-reduced-motion: no-preference)'
const MOBILE_MOTION =
  '(max-width: 63.99rem) and (min-height: 20rem) and (prefers-reduced-motion: no-preference)'

export function initScroll() {
  gsap.registerPlugin(ScrollTrigger)

  const media = gsap.matchMedia()

  // Animations created in these callbacks are reverted when the query stops matching
  media.add(DESKTOP_MOTION, () => {
    const root = document.documentElement
    root.classList.add('is-scrolly')

    initOpening()
    initCraft()
    const stopLoading = loadAhead()

    return () => {
      stopLoading()
      root.classList.remove('is-scrolly')
    }
  })

  media.add(MOBILE_MOTION, initMobileHero)

  // Alegreya swaps in late and changes section heights, which moves trigger positions
  document.fonts.ready.then(() => ScrollTrigger.refresh())
}
