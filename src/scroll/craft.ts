import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Scroll lengths in viewport widths
const HOLD = 0.1
const STEP = 0.25 // per card

const clamp01 = gsap.utils.clamp(0, 1)
const smooth = (t: number) => t * t * (3 - 2 * t)

/**
 * Cards, then necklace, then quote, in one pinned horizontal run.
 * This works out where the reader is and sets CSS variables. The layout maths lives in main.css.
 */
export function initCraft() {
  const track = document.querySelector<HTMLElement>('#craft')!
  const inner = track.querySelector<HTMLElement>('.track__inner')!
  const closing = track.querySelector<HTMLElement>('#closing')!
  const necklace = track.querySelector<HTMLElement>('.necklace')!
  const cards = gsap.utils.toArray<HTMLElement>('.timeline__item', track)
  const last = cards.length - 1

  const width = () => document.documentElement.clientWidth
  const cardsLength = () => width() * (HOLD + STEP * last)
  const length = () => cardsLength() + closing.offsetLeft + closing.offsetWidth - width()

  function render(scrolled: number) {
    // Which card is centred: 0 is the yacht, 2.5 is halfway between the third and fourth
    const current = gsap.utils.clamp(0, last, (scrolled / width() - HOLD) / STEP)
    // Once the last card is centred, the whole row moves 1px per scrolled pixel
    const pan = Math.max(0, scrolled - cardsLength())
    const necklaceStart = closing.offsetLeft

    // Neighbouring focus values always add up to 1, so the row's total width never changes
    let earlierFocus = 0
    cards.forEach((card, i) => {
      const focus = smooth(clamp01(1 - Math.abs(i - current)))
      card.style.setProperty('--focus', `${focus}`)
      card.style.setProperty('--slot', `${i - current}`)
      card.style.setProperty('--push', `${earlierFocus - (1 - focus) / 2}`)
      earlierFocus += focus
    })

    const vars = {
      '--pan': `${-pan}px`,
      '--cards-left': last - current,
      '--heading': 1 - clamp01((current - last + 0.8) / 0.6),
      '--expand': clamp01(pan / (necklaceStart * 0.85)),
      '--label': clamp01((pan / necklaceStart - 0.7) / 0.3),
      // Holds the label at screen centre while the photo pans behind it
      '--label-x': `${gsap.utils.clamp(0, necklace.offsetWidth - width(), pan - necklaceStart)}px`,
    }
    for (const [name, value] of Object.entries(vars)) inner.style.setProperty(name, `${value}`)
  }

  render(0)
  ScrollTrigger.create({
    trigger: track,
    start: 'top top',
    end: () => `+=${length()}`,
    pin: true,
    anticipatePin: 1,
    onUpdate: (self) => render(self.scroll() - self.start),
    onRefresh: (self) => render(self.progress * (self.end - self.start)),
  })
}
