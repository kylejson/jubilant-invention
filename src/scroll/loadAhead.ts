/**
 * Native lazy loading can't see ahead inside the sideways tracks: panels waiting off to the
 * side are clipped, so they'd only start loading once on screen. This loads a whole
 * track's images when the reader is within two screens of it.
 */
export function loadAhead() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        for (const image of target.querySelectorAll('img')) image.loading = 'eager'
        observer.unobserve(target)
      }
    },
    { rootMargin: '200% 0px' },
  )

  // After load, so nothing competes with the hero photo
  const start = () => document.querySelectorAll('.track').forEach((track) => observer.observe(track))
  if (document.readyState === 'complete') start()
  else addEventListener('load', start, { once: true })

  return () => {
    removeEventListener('load', start)
    observer.disconnect()
  }
}
