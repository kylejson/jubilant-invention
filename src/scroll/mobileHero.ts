import gsap from 'gsap'

// Mobile hero: headline, then intro. The photo is sticky in main.css
export function initMobileHero() {
  const hero = document.querySelector<HTMLElement>('#hero')!
  const words = hero.querySelectorAll('.word')
  const headline = hero.querySelector('.hero__headline')
  const deck = hero.querySelector('.deck')

  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    })
    .fromTo(
      words,
      { opacity: 0, filter: 'blur(8px)' },
      { opacity: 1, filter: 'blur(0px)', duration: 0.14, stagger: 0.07 },
      0.03,
    )
    .to(headline, { opacity: 0, duration: 0.14 }, 0.6)
    .fromTo(deck, { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.72)
    .to({}, { duration: 0.14 }) // reading pause
}
