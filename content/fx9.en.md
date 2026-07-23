## Core Notes

### The three gradients

```css
background: linear-gradient(100deg, #ff4d1f, #ffb347, #4fbab1);
background: radial-gradient(circle at 30% 30%, #fff, transparent 70%);
background: conic-gradient(from 0deg, red, yellow, green, red);
```

- **linear**: `0deg` points up, `90deg` right (clockwise); stops may carry positions: `#f40 20%, #fb4 60%`;
- **radial**: outward from a center, `at x% y%` — the raw material of spotlights and glows (chapter JS2 drives one with the pointer);
- **conic**: sweeps around the center — pie charts, color wheels, rotating border glows.

### Why gradients can't transition

A `background-image` is an **image**, not a number — no interpolation is defined between two gradient images, so `transition: background 1s` snaps. Three ways out:

1. **animate background-position** (this chapter's hero): paint the gradient oversized, slide the window;
2. stack two gradients, fade the top one's `opacity`;
3. register the gradient's colors/angle as interpolable custom properties with `@property` (newer, progressive enhancement).

### The hero recipe: oversized gradient + sliding window

```css
.shimmer {
  background: linear-gradient(100deg, #ff4d1f, #ffb347, #4fbab1, #ff4d1f);
  background-size: 300% 100%;               /* canvas 3× wide */
  animation: slide 3s linear infinite;
}
@keyframes slide { to { background-position: 300% 0; } }
```

Essentials:

- **first and last stops share a color** so the loop is seamless;
- `background-size: 300%` paints onto a triple-width canvas; the element is just a window;
- what animates is `background-position` — interpolable, and layout-free.

### Pouring a gradient into type

```css
.gradient-text {
  background: linear-gradient(...);
  -webkit-background-clip: text;   /* prefix still needed */
  background-clip: text;
  color: transparent;              /* let the background show through */
}
```

`background-clip: text` clips the background **to the glyph shapes**; transparent `color` lets it show. Stack it on the sliding-window recipe = the demo's shimmer headline.

### The skeleton shimmer

The same trick in greyscale, as a loading placeholder:

```css
.skeleton {
  background: linear-gradient(90deg, #eee 25%, #f7f7f7 50%, #eee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s linear infinite;
}
@keyframes shimmer { to { background-position: -200% 0; } }
```

## Code Walkthrough

The demo's `background-size` slider is worth dwelling on: at 100 % the window *is* the canvas and nothing appears to travel; only past ~300 % does light *sweep across* the text — **shimmer exists because the window is smaller than the canvas**.

## Exercises

1. Build a rainbow-border button: conic-gradient behind, a solid inner layer masking all but the rim, then rotate the conic.
2. Re-color the skeleton shimmer for a dark theme.
3. Explain: why must the loop's first and last stops share a color to cycle seamlessly?
4. Self-check: after `background-clip: text`, what do you see if you forget `color: transparent`?

**Answer sketch.** 1) outer conic + `@property --angle` or a rotating pseudo-element; inner layer `inset: 2px` solid; 2) swap the greys for `#222/#2a2a2a/#222`; 3) position 0 % and 300 % must show the same phase or the restart flashes; 4) the text color paints over the clipped background — the gradient is hidden.
