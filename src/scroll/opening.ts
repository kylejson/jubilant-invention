import gsap from 'gsap'

export function initOpening() {
  const track = document.querySelector<HTMLElement>('#opening')!
  const inner = track.querySelector<HTMLElement>('.track__inner')!
  const distance = () => inner.offsetWidth - document.documentElement.clientWidth

  gsap.to(inner, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: track,
      start: 'top top',
      end: () => `+=${distance()}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
}
