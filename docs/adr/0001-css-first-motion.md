# 0001: CSS-first motion

Status: Accepted

## Context

The page has an entrance animation, a looping logo belt and title reveals tied to scroll. A JavaScript animation library or smooth scrolling would handle all of that, but it adds weight and a second source of truth for timing.

## Decision

All motion is CSS.

- The entrance and the logo belt are `transform` keyframes.
- Scroll-linked title reveals and the section transitions use native `animation-timeline: view()` inside `@supports`. The transition shifts a section's content up as it enters, so the section before covers the top, and the scroll brings it to rest.
- The technology logos in the Stack section are thrown on two nested CSS animations, one for the arc and one for the drift and spin. A small timer picks which four fly next, and it stops while the section is off screen.
- Browsers without support, and users with `prefers-reduced-motion`, get the static title.
- I do not use GSAP, Framer Motion, Lenis or any smooth scrolling.

## Consequences

- Less JavaScript is shipped, and animations run on the compositor.
- In browsers that lack scroll-driven animations, titles are static. The content is the same, only the reveal is missing.
- Choreography that depends on scroll position or sequencing across sections is harder to express in CSS, so I design within that limit.
