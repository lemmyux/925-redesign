# 925 live prototypes

Clickable builds of the V1 (Figma `1696:460`) and V2 (`1696:533`) landing pages, for checking text, hover, scroll and hero entrance behaviour in a browser.

- `index.html`: launcher. `v1/index.html`, `v2/index.html`: the pages.
- Layout, text and images come straight from the Figma frames (exported 2026-12-06). All copy is plain HTML text.
- `assets/proto.js` adds the interactions; with JS off, every word is still on the page.
- Open locally: `npx serve prototype` (or open `prototype/index.html` in a browser).

## Interactions
- Intro curtain with the owl, then hero entrance: headline words rise, copy and nav fade in, stats count up, hero image eases out of a zoom. Light parallax on the hero image.
- Section headings reveal word by word; text and images fade or unmask as they scroll in. Smooth scrolling (Lenis).
- Owl custom cursor: grows on links and buttons, shows "View" on work cards and "Play" on the show reel.
- V1: show reel thumbnails switch the main frame (auto-advances), case study strip runs as a marquee (drag to scrub, slows on hover), Doto numbers count up, process stems grow, gallery circles drift with scroll.
- V2: client logo marquee, show reel play/pause with progress, award rows highlight with an image that follows the cursor, process tabs switch the step, blog topics open on click, Fragment Mono labels scramble in.
- Both: services list hover swaps the active row, testimonial arrows and swipe, FAQ accordion, real form inputs, selectable chips, pill buttons with a text roll.

- From the Pinterest references: an image pill that opens inside big headings and cycles through case study covers (V1 "Our work", V2 "Selected works"), grids that reveal in a scattered order, thumbnails that lift on hover, and a page switch curtain that names the destination.

## Notes
- FAQ answers for the closed questions and the process step copy for Call, Scope, Build and Launch on V2 are placeholder text written for the prototype.
- The 1440 artboard scales to the window width; it is not a responsive mobile layout yet.
- `tools/` holds the Figma-to-HTML export script and build files used to generate the pages.
