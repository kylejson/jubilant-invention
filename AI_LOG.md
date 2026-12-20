# AI log

I built this project with Claude Code. This log covers selected prompts from each step, not the full transcript.

## Starting point

I gave Claude a planning document before any code was written. It held my technical decisions, my priorities and the order of the commits. My first prompt was to read it and not build anything yet.

From there I set a few rules:

- Work on one step at a time, then stop so I can review it.
- I approve the edits, and I make the commits and pushes myself.
- Confirm your understanding before starting anything that could be read two ways.
- Use the live New York Times page as a reference only, mainly for the animation sequencing, because Figma wasn't as clear there. Don't copy its code.

When sources disagreed, the written spec decided what was included and Figma decided how it looked.

## Prompts by step

### 1. Setup

- I asked Claude to start step 1 and move or rename the supplied assets folder as it saw fit.
- After pushing, I asked it to check the Vercel deployment before we went further, so we could fix any problem early.

### 2. Design tokens

- I asked it to confirm the caption red and compare our spacing with the live page: "JUST that and confirm some of our other values are close but DO NOT COPY."

### 3. Mobile layout

- The first version had the right order but the wrong layout, with images wide enough to cause sideways scrolling. Before moving on, I asked what we expected the mobile page to be at this stage.
- I edited and reprompted to go "through the mobile view one piece at a time". I proposed a code change to match the spec.

### 4. Desktop scroll animation (GSAP)

I had looked over the GSAP documentation before writing the planning document, and that is why I chose GSAP and ScrollTrigger for this.

**Hero, motif and flat-lay**

- I described each section and its motion using the written spec as context, and had Claude confirm its understanding before building.
- The plan seemed to miss the sections that scroll sideways again after the flat-lay, so I reprompted with the live page as a reference for the sequencing. That led to the rule above about the spec and Figma.

**Body copy**

- I pointed out that the body copy doesn't slide over the photo on the live page. The written spec says it should, so I chose to keep the overlap.

**Carousel and closing sections**

- After reviewing the first version, I edited and reprompted for the necklace caption to match Figma and the quote to arrive sooner in the scroll, with understanding confirmed first.
- I reprompted once more to move the quote closer to the center of its frame, and we agreed on the amount before the change was made.

### 5. Header bar

- I asked to include the header "if it's not a big lift", in a separate commit after the GSAP work.

### 6. Mobile hero

- I had already explained in step 3 that the hero would later get scroll-based fades, so the static version was built with that in mind. This step added them, separately from the desktop animation.

### 7. Content check

- I noticed the fonts looked heavier than the live page, so I edited the planned content check prompt to include the font weight. It went from 500 to 400.

### 8. Accessibility

- I asked for the accessibility pass as its own step, as planned. More on this below.

### 9. Performance

- I asked for the performance pass as its own step.
- I then reprompted with my performance checklist to confirm each item had been considered. It checked them against the code we had already written.

### 10. Polish

- I asked for the code comments to be brief and descriptive, mainly labels. The built CSS and JavaScript were identical before and after.

## Why the last steps mattered most

A scroll-driven page is easy to make impressive and hard to make usable. Moving content sideways can shut out people who use a keyboard, a screen reader or reduced motion. Large photos can make the page slow before the story even starts. I planned accessibility and performance as separate steps with their own commits so they wouldn't be squeezed out by the animation.

**Accessibility**

- With reduced motion turned on, the page becomes a normal vertical article with all the same content.
- The whole page can be scrolled from the keyboard. There is a skip link, and focus outlines are visible.
- Headings, landmarks and image descriptions are in place for screen readers.
- The Figma caption red was too light against the photo, so it was darkened. It passes the 4.5:1 contrast target at four of the five spots sampled, and falls short over one fold in the fabric.
- Automated checks with axe found no failures on desktop or phone sizes, with and without reduced motion.

**Performance**

Lighthouse scores, run locally before and after the step:

| | Before | After |
|---|---|---|
| Phone score | 72 | 97 |
| Desktop score | 85 | 100 |
| Phone, main photo appears | 15.9 s | 2.4 s |
| Desktop, main photo appears | 2.7 s | 0.6 s |
| Phone, downloaded on load | 3,580 KB | 233 KB |
| Desktop, downloaded on load | 4,940 KB | 490 KB |

Most of this came from resizing every photo for each screen size, loading the hero first and the rest only when needed, and serving the fonts from the site itself.

**Not tested yet:** a real screen reader but I did test the vercel deploy on a few mobile devices. The checks above used automated tools and simulated screen sizes. Also used chrome dev tools device selector when developing locally.
