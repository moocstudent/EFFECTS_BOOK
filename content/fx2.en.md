## Core Notes

### transform moves pixels, not layout

Move an element with `margin-left` or `left` and the browser must **re-lay out** the page — neighbors may shift. `transform` applies **after** layout: the element's slot in the flow never moves (the dashed outline in the demo); only the **painted pixels** are translated, rotated or scaled.

Two consequences:

1. **Neighbors are untouched** — ideal for purely visual motion;
2. **It's fast** — the work can go entirely to the compositor thread, skipping layout and paint.

### The four 2D functions

```css
transform: translate(40px, -10px);  /* px or % (of the element's own size) */
transform: rotate(30deg);
transform: scale(1.2);              /* unitless factor; scale(x, y) allowed */
transform: skewX(15deg);
```

Percentages in `translate` are relative to **the element itself** — which is exactly why the classic centering trick works:

```css
.center {
  position: absolute;
  left: 50%; top: 50%;               /* relative to the parent */
  transform: translate(-50%, -50%);  /* relative to itself */
}
```

### Order matters

Functions apply **left to right**, and matrix multiplication doesn't commute:

```css
transform: translateX(100px) rotate(45deg);
/* move right 100px, then spin in place */

transform: rotate(45deg) translateX(100px);
/* spin first — the axes spin too — then move 100px along the diagonal */
```

When unsure, crank both sliders in the demo and mentally swap them.

### transform-origin: where the pivot sits

Rotation and scaling revolve around a **reference point**, `center` by default. Set `top left` and the element swings around its corner — page-flips, pendulums, menus growing out of a button all rely on it:

```css
.pendulum { transform-origin: top center; }
```

### The pipeline: why transform is cheap

Each frame the browser roughly does:

**Layout → Paint → Composite**

- Changing `width` / `margin`: all three steps — most expensive;
- Changing `background` / `box-shadow`: skips layout, still repaints;
- Changing `transform` / `opacity`: **composite only** — the layer is already painted; the GPU just repositions it.

Hence the first rule of smooth 60 fps animation: **animate only transform and opacity** whenever you can.

## Code Walkthrough

The demo's generated code is the lesson:

```css
.box {
  transform-origin: center;
  transform: translate(40px, 0px)
             rotate(30deg)
             scale(1.2)
             skewX(0deg);
}
```

All four functions live in **one** `transform` declaration, applied as a single composed matrix. Write two separate `transform` declarations and the later one **replaces the whole thing** — the classic beginner mistake.

## Exercises

1. Using transform only, make a card tilt right and grow on hover: `rotate(2deg) scale(1.03)` — and explain why not to grow it with `width`.
2. Set `transform-origin: bottom center` and build a "squashed clay" `scaleY(0.8)` press effect.
3. In the `translate(-50%, -50%)` centering trick, what is each 50 % relative to?
4. Self-check: after `rotate(90deg) translateX(50px)`, which direction did the element actually move?

**Answer sketch.** 1) width triggers reflow and pushes neighbors; 2) with the origin at the bottom, the squash presses downward; 3) left/top % → parent, translate % → the element itself; 4) the axes are rotated 90°, so it moves down 50 px.
