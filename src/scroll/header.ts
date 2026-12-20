const header = document.querySelector<HTMLElement>('.site-header')!

// Pin start, below the sticky header
export const belowHeader = () => `top ${header.offsetHeight}px`
