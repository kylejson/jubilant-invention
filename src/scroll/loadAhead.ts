// Early image loading for the horizontal tracks, which native lazy loading can't see into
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

  // Wait for the hero photo
  const start = () => document.querySelectorAll('.track').forEach((track) => observer.observe(track))
  if (document.readyState === 'complete') start()
  else addEventListener('load', start, { once: true })

  return () => {
    removeEventListener('load', start)
    observer.disconnect()
  }
}
