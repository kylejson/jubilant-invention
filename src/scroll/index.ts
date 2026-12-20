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

  // Desktop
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

  // Phone and tablet
  media.add(MOBILE_MOTION, initMobileHero)

  // Remeasure once fonts load
  document.fonts.ready.then(() => ScrollTrigger.refresh())
}
