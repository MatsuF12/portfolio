# 0002: No WebGL

Status: Accepted

## Context

The reference sites that inspired the layered look use three.js and WebGL. I wanted a similar depth without a canvas, a 3D library and a render loop running while nobody interacts.

## Decision

This site does not use WebGL.

- The seigaiha background is a server-rendered SVG `<pattern>`.
- The structure lens is a fixed-size circle moved with `transform`. An inner sheet is counter-translated so the content stays aligned with the page.
- The lens position comes from CSS variables, written in a `pointermove` handler throttled with `requestAnimationFrame`. React does not re-render on pointer movement.
- A `Show structure` button gives keyboard and touch users the same view.
- I considered a WebGL shader for the background and dropped it, because it meant continuous GPU work for a decorative effect.

## Consequences

- No continuous GPU cost, and the background is part of the server HTML.
- The effect is flatter than a shader: no real-time distortion or lighting.
- The lens depends on CSS variables and a small amount of client code, kept in one Client Component and its hooks.
