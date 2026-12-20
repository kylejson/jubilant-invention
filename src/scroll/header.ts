const header = document.querySelector<HTMLElement>('.site-header')!

/** ScrollTrigger start: pin when the section's top reaches the sticky header's bottom edge */
export const belowHeader = () => `top ${header.offsetHeight}px`
