// Native share sheet where there is one, otherwise copy the link
export function initShare() {
  const button = document.querySelector<HTMLButtonElement>('[data-share]')!
  const label = button.querySelector<HTMLElement>('[data-share-label]')!

  button.addEventListener('click', async () => {
    const url = location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      label.textContent = 'Link copied'
    } catch (error) {
      // Closing the share sheet also lands here, and needs no message
      if (error instanceof DOMException && error.name === 'AbortError') return
      label.textContent = "Couldn't share"
    }
    setTimeout(() => (label.textContent = 'Share'), 2000)
  })
}
