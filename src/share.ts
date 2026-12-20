// Native share sheet where there is one, otherwise copy the link
export function initShare() {
  const button = document.querySelector<HTMLButtonElement>('[data-share]')!
  const label = button.querySelector<HTMLElement>('[data-share-label]')!
  // Separate from the button, because text changes inside one aren't reliably announced
  const status = document.querySelector<HTMLElement>('[data-share-status]')!

  function say(message: string) {
    label.textContent = message
    status.textContent = message
    setTimeout(() => {
      label.textContent = 'Share'
      status.textContent = ''
    }, 2000)
  }

  button.addEventListener('click', async () => {
    const url = location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      say('Link copied')
    } catch (error) {
      // Closing the share sheet also lands here, and needs no message
      if (error instanceof DOMException && error.name === 'AbortError') return
      say("Couldn't share")
    }
  })
}
