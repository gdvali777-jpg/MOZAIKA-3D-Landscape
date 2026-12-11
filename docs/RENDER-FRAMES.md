# Render frame

The `?view=render` view shows one still, `hero`: the street render of Mozaika from Gazapkhuli Street (`public/renders/hero.webp`, 1865 × 1200, from biograpi.ge). It is a stop-frame, not a 360° turn.

## Floors

`frame.floors.MZ` holds one measured outline per residential floor (5–22), 12 points each: the top line, then the bottom line in reverse. The building is seen from the corner, so each floor line runs along two faces:

- left wing, front face: lines meet at the vanishing point (-795, 1129);
- right wing and the left wing's side face: lines meet at (1506, 1093).

The rails were measured on the slab lines at x 740 (left, 276 + 36.7 px a floor) and x 1012 (right, 303 + 36 px a floor). Floor *f* runs from line 22 − *f* to line 23 − *f*. Bottoms are clipped to the podium roof, so floor 5 shows only the strip above the podium.

The facade rhythm matches the architectural sketch: upper box 20–22, recess 18–19, middle box 10–17, recess 9, lower box 6–8, floor 5 behind the podium.

## Paint and hit test

Floors are transparent at rest (no grid, no red or green). The floor under the pointer, or the last tapped floor, is painted Mozaika green (`.is-hot`, `rgba(var(--brand-rgb), .62)`). The hover tip reads `სართული N · X თავისუფალი` (0 when nothing is free).

A click picks the floor whose own outline holds the point (`floorAtPoint` in `src/render-view.js`). On a small screen a thin floor gets a larger invisible target that follows the same curve (`expandBand`).

To add a frame, put the WebP under `public/renders/`, measure the slab lines on each face, write the outlines into `render-frames.json`, and check them against the render at 1440, 768 and 390 px wide.
