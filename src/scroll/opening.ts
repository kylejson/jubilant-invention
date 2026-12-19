import gsap from 'gsap'

// Scroll lengths in viewport widths, so the timeline keeps its proportions on resize
const INTRO = 0.6
const SLIDE = 1.75 // motif (0.75) + flat-lay (1)

export function initOpening() {
  const track = document.querySelector<HTMLElement>('#opening')!
  const inner = track.querySelector<HTMLElement>('.track__inner')!
  const headline = track.querySelector<HTMLElement>('.hero__headline')!
  const deck = track.querySelector<HTMLElement>('.deck')!

  // The words' entrance on load is CSS, so this only ever touches the headline as a whole
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: track,
        start: 'top top',
        end: () => `+=${track.clientWidth * (INTRO + SLIDE)}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })
    .to(headline, { opacity: 0, duration: 0.2 }, 0.03)
    .fromTo(deck, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.22)
    .to(
      inner,
      { x: () => document.documentElement.clientWidth - inner.offsetWidth, duration: SLIDE },
      INTRO,
    )
}
