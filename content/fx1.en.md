## Core Notes

### What the browser does without transition

CSS is a **description of states**: `.btn` is one state, `.btn:hover` is another. By default, switching states is **instantaneous** — grey on one frame, orange on the next. That's the snap.

`transition` tells the browser: **when a property's value changes, don't jump — interpolate over a period of time.**

```css
.btn {
  background: #0e3a3a;
  transition: background 0.3s ease;
}
.btn:hover { background: #ff4d1f; }
```

For 0.3 seconds the browser computes an in-between color on every frame. At 60 Hz, 0.3 s ≈ 18 frames — 18 intermediate states.

### The four-part shorthand

```css
transition: <property> <duration> <timing-function> <delay>;
transition: transform 0.4s ease-out 0.1s;
```

- **property** — what to transition; `all` covers everything (convenient, but in production name properties explicitly).
- **duration** — required, or nothing transitions. Of two time values, **the first is duration, the second is delay**.
- **timing-function** — defaults to `ease`. Full story in chapter KA2.
- **delay** — wait before starting; useful for sequencing.

Multiple properties are comma-separated, each with its own rhythm:

```css
transition: background 0.2s ease, transform 0.4s ease-out;
```

### What can transition

Only **interpolable** properties: two values must yield a computable "in-between".

| Transitions | Doesn't |
| --- | --- |
| colors (color, background) | `display: none → block` |
| lengths (width, margin, font-size) | `height: auto` (no concrete number) |
| numbers (opacity, z-index) | `font-family` |
| transform, filter | most keyword properties |

`display` and `auto` height are the two classic traps: work around the first with `opacity + visibility` (or the newer `transition-behavior: allow-discrete`), the second with `max-height` or the `grid-template-rows: 0fr → 1fr` trick.

### Which side transition belongs on

On the **base state**, not on `:hover`:

```css
/* ✅ smooth both entering and leaving hover */
.btn { transition: all 0.3s; }
.btn:hover { transform: translateY(-6px); }

/* ⚠️ smooth in, instant snap back out */
.btn:hover { transition: all 0.3s; transform: translateY(-6px); }
```

Why: when the pointer leaves, the whole `:hover` rule stops applying — including the `transition` written inside it.

## Code Walkthrough

The demo's floating card, in full:

```css
.card {
  background: #0e3a3a;
  color: #f3efe6;
  box-shadow: 0 2px 6px rgba(0, 0, 0, .15);
  transition: all 0.4s ease;
}
.card:hover {
  background: #ff4d1f;
  transform: translateY(-10px) scale(1.04);
  box-shadow: 0 18px 36px -14px rgba(0, 0, 0, .45);
}
```

Three properties — background, transform, shadow — interpolate in lockstep under one `transition: all`. Rise + recolor + growing shadow together sell the illusion of being *picked up*.

## Exercises

1. Using only `transition`, build a link underline that grows left-to-right (hint: `background-size`, or scale a pseudo-element).
2. Set the demo's delay to 0.5 s and feel the hesitation — when is a delay actually good design?
3. Why does `transition: height 0.3s` do nothing on an `height: auto` element? Give two workarounds.
4. Self-check: in `transition: 0.3s 0.1s`, which value is duration and which is delay?

**Answer sketch.** 1) pseudo-element `scaleX(0) → scaleX(1)` with `transform-origin: left`; 2) hover-intent guards on menus; 3) auto can't interpolate; use a generous `max-height`, or `grid-template-rows: 0fr→1fr`; 4) first time value = duration (0.3 s), second = delay (0.1 s).
