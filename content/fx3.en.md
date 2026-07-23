## Core Notes

### perspective: how far the viewer sits

All 3D depth in CSS comes from perspective projection: **near looks big, far looks small**. `perspective` declares the viewer's distance from the z = 0 plane:

```css
.scene { perspective: 800px; }
```

- **Small** values (say 300px): camera up close, drama and distortion;
- **Large** values (2000px): near-parallel projection, rotation looks flat.

The useful range is **600–1200px**. Drag the demo's slider and watch the card's edges distort.

### Two spellings, two meanings

```css
/* 1: on the parent — all children share one vanishing point */
.scene { perspective: 800px; }

/* 2: as a function — each element gets its own vanishing point */
.card { transform: perspective(800px) rotateY(30deg); }
```

For a group of cards, the parent property looks naturally coherent; for a single element, the function is convenient.

### The three rotation axes

Right-hand frame: x runs right, y runs down, z points **at you**.

```css
rotateX(45deg)  /* horizontal axis — like a laptop lid */
rotateY(45deg)  /* vertical axis — like a door */
rotateZ(45deg)  /* the screen normal — plain 2D rotate */
```

### The flip card's three-piece puzzle

**Structure**: scene (perspective) → card (preserve-3d + transition) → two faces.

```html
<div class="scene">
  <div class="card">
    <div class="face front">Front</div>
    <div class="face back">Back</div>
  </div>
</div>
```

```css
.scene { perspective: 800px; }
.card {
  position: relative;
  transform-style: preserve-3d;      /* key 1: children stay in 3D space */
  transition: transform 0.8s;
}
.scene:hover .card { transform: rotateY(180deg); }

.face {
  position: absolute; inset: 0;
  backface-visibility: hidden;       /* key 2: hide when facing away */
}
.face.back { transform: rotateY(180deg); }  /* key 3: pre-rotate the back */
```

All three keys are load-bearing:

1. **preserve-3d** — the default `flat` squashes children onto the parent's plane, so both faces stay visible forever;
2. **backface-visibility: hidden** — without it, the flipped view is a mirror image of the front;
3. **pre-rotating the back 180°** — so that after the card turns 180°, the back faces the viewer exactly.

## Code Walkthrough

The demo's transition uses `cubic-bezier(.34, 1.2, .4, 1)` — y2 slightly above 1 gives the landing a small **overshoot**, more physical than plain `ease` (see chapter KA2).

In manual mode, drag `rotateY` yourself: at 90° the card vanishes into a line — that's the exact moment the two faces trade places.

## Exercises

1. Convert the demo to flip around the X axis (rotateX). What everyday object does it resemble?
2. Remove `backface-visibility: hidden` and flip. Describe what you see and explain why.
3. Build the front + right face of a 3D cube (second face: `rotateY(90deg) translateZ(...)`).
4. Self-check: perspective 300px vs 2000px — which gives the wilder 3D?

**Answer sketch.** 1) a flip clock / scoreboard; 2) a mirrored front, since the reverse side isn't hidden; 3) rotate the face 90° then push it out half an edge along its new z; 4) 300px — closer viewer, stronger perspective.
