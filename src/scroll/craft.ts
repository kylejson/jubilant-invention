import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { belowHeader } from './header'

// Scroll lengths in viewport widths
const HOLD = 0.1
const STEP = 0.25 // per card
const REVEAL = 0.6 // pause while the pendant opens

const clamp01 = gsap.utils.clamp(0, 1)
const smooth = (t: number) => t * t * (3 - 2 * t)

// Carousel and closing track: scroll position to CSS variables, layout in main.css
export function initCraft() {
  const track = document.querySelector<HTMLElement>('#craft')!
  const inner = track.querySelector<HTMLElement>('.track__inner')!
  const closing = track.querySelector<HTMLElement>('#closing')!
  const necklace = track.querySelector<HTMLElement>('.necklace')!
  const quote = track.querySelector<HTMLElement>('.closing__cascade')!
  const pendant = track.querySelector<HTMLElement>('.pendant')!
  const words = gsap.utils.toArray<HTMLElement>('.cascade-word', quote)
  const cards = gsap.utils.toArray<HTMLElement>('.timeline__item', track)
  const last = cards.length - 1

  const width = () => document.documentElement.clientWidth
  const cardsLength = () => width() * (HOLD + STEP * last)
  const length = () =>
    cardsLength() + closing.offsetLeft + closing.offsetWidth - width() + width() * REVEAL

  function render(scrolled: number) {
    // Centered card, fractional between cards
    const current = gsap.utils.clamp(0, last, (scrolled / width() - HOLD) / STEP)
    // Scroll past the last card
    const travelled = Math.max(0, scrolled - cardsLength())
    const necklaceStart = closing.offsetLeft
    const pendantStart = necklaceStart + pendant.offsetLeft
    // Sideways movement, paused for the pendant
    const pan =
      travelled < pendantStart
        ? travelled
        : Math.max(pendantStart, travelled - width() * REVEAL)

    // Card scale and position
    let earlierFocus = 0
    cards.forEach((card, i) => {
      const focus = smooth(clamp01(1 - Math.abs(i - current)))
      card.style.setProperty('--focus', `${focus}`)
      card.style.setProperty('--slot', `${i - current}`)
      card.style.setProperty('--push', `${earlierFocus - (1 - focus) / 2}`)
      earlierFocus += focus
    })

    // Quote exit, line by line
    const leaving = (pan - necklaceStart - quote.offsetLeft) / (width() * 0.5) + 0.2
    words.forEach((word, i) => {
      const start = (i / words.length) * 0.65
      word.style.setProperty('--leave', `${clamp01((leaving - start) / 0.35)}`)
    })

    // Track, necklace and pendant
    const vars = {
      '--pan': `${-pan}px`,
      '--cards-left': last - current,
      '--heading': 1 - clamp01((current - last + 0.8) / 0.6),
      '--expand': clamp01(pan / (necklaceStart * 0.85)),
      '--label': clamp01((pan / necklaceStart - 0.7) / 0.3),
      '--reveal': smooth(clamp01((travelled - pendantStart) / (width() * 0.6) + 0.25)),
      '--label-x': `${gsap.utils.clamp(0, necklace.offsetWidth - width(), pan - necklaceStart)}px`,
    }
    for (const [name, value] of Object.entries(vars)) inner.style.setProperty(name, `${value}`)
  }

  render(0)
  ScrollTrigger.create({
    trigger: track,
    start: belowHeader,
    end: () => `+=${length()}`,
    pin: true,
    anticipatePin: 1,
    onUpdate: (self) => render(self.scroll() - self.start),
    onRefresh: (self) => render(self.progress * (self.end - self.start)),
  })
}
