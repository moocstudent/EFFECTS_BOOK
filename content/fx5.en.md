## Core Notes

### An easing function maps time onto progress

When an animation is 40 % through its **time**, the property need not be 40 % through its **change** — a function sits in between:

**progress = f(time)**, both normalized to 0…1.

- `linear`: f(t) = t. Almost nothing in the physical world starts and stops at constant speed, so it reads as mechanical, fake.
- `ease-out`: fast then slow — a thrown object decelerating to rest. **The default good choice for entrances**: instant response, gentle landing.
- `ease-in`: slow then fast — winding up. Fits **exits**.
- `ease-in-out`: slow at both ends; right for ping-pong motion.

### The cubic bezier: two points that bend time

`cubic-bezier(x1, y1, x2, y2)` draws a curve from (0,0) to (1,1), bent by control points P1 and P2:

- **x is time**, so x1 and x2 must stay within 0–1;
- **y is progress**, and y may leave 0–1 — which is exactly where **overshoot** comes from.

The five keywords are just bezier aliases:

```css
ease         = cubic-bezier(0.25, 0.1, 0.25, 1)
ease-in      = cubic-bezier(0.42, 0, 1, 1)
ease-out     = cubic-bezier(0, 0, 0.58, 1)
ease-in-out  = cubic-bezier(0.42, 0, 0.58, 1)
linear       = cubic-bezier(0, 0, 1, 1)
```

### Overshoot and anticipation

```css
/* overshoot: fly past, settle back — y2 > 1 */
transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);

/* anticipation: dip backwards first — y1 < 0 */
transition-timing-function: cubic-bezier(0.36, -0.4, 0.66, 1.2);
```

Drag y1 to −0.5 in the demo: the ball **retreats** briefly before launching — the "anticipation" of the twelve principles of animation.

### steps(): don't interpolate, jump

```css
animation-timing-function: steps(8, end);
```

Slices time into 8 stairs with **no tweening between them**. Two big uses:

1. **Sprite-sheet animation**: an 8-frame walk cycle, `steps(8)` snapping `background-position` cell by cell;
2. **Typewriters**: width growing in character-sized stairs.

## Code Walkthrough

The demo's left panel plots f(t): time across, progress up, the dashed diagonal being linear. The two lanes on the right race the same displacement — **same duration, different personality**.

The curve is computed with the bezier parametric form (same as the demo source):

```js
// t ∈ [0,1] is the parameter, not time!
bx = 3(1-t)²t·x1 + 3(1-t)t²·x2 + t³
by = 3(1-t)²t·y1 + 3(1-t)t²·y2 + t³
```

What the browser really does: given time x, numerically solve for t, then evaluate y — a tiny root-finding step.

## Exercises

1. Pick an easing for a modal pop-in: quick response, a whisper of bounce at the end. Write your cubic-bezier.
2. Build a typewriter that types 20 characters in 3 s using `steps()` (hint: `width: 20ch` + `overflow: hidden`).
3. Explain why x1/x2 are clamped to 0–1 while y1/y2 are not.
4. Self-check: entrances usually use ease-out rather than ease-in — why?

**Answer sketch.** 1) e.g. `cubic-bezier(0.34, 1.4, 0.64, 1)`; 2) `animation: type 3s steps(20, end) forwards`; 3) x is the time axis — time can't run backwards or past the duration; y is progress and may overshoot; 4) the user is waiting for the result: ease-out shows it fast, then lands it gently.
