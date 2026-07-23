## Core Notes

### Shadow is a page's altitude

There is no real light in an interface, yet the eye **infers height from shadows**: the larger and softer the shadow, the higher the object floats. Material Design's elevation system is precisely this physical intuition turned into a spec.

```css
box-shadow: <offset-x> <offset-y> <blur> <spread> <color>;
box-shadow: 0 12px 28px -8px rgba(0, 0, 0, 0.35);
```

The four lengths:

- **offset-x / offset-y** — displacement. Light "comes from above", so x = 0, y positive;
- **blur** — softness of the edge; the main carrier of altitude;
- **spread** — grow/shrink the shadow before blurring. A **negative** value tucks the shadow inside the card's footprint — the key to a *soft float*;
- **color** — always `rgba()`; control weight with alpha. Solid black shadows are the most common source of cheapness.

### Layered shadows: sharp near, diffuse far

A real shadow is contact shadow + ambient shadow; one layer can't do both. The idiom is two or three:

```css
box-shadow:
  0 1px 2px rgba(0, 0, 0, 0.24),        /* near: small, sharp */
  0 8px 24px rgba(0, 0, 0, 0.18),       /* mid: main cast */
  0 24px 48px -12px rgba(0, 0, 0, 0.16); /* far: big, diffuse */
```

The `inset` keyword folds the shadow inward — sunken inputs, pressed buttons.

### The glassmorphism trio

```css
.glass {
  background: rgba(255, 255, 255, 0.14);      /* ① translucent fill */
  backdrop-filter: blur(8px);                 /* ② background blur */
  border: 1px solid rgba(255, 255, 255, 0.3); /* ③ highlight hairline */
}
```

**`filter` blurs the element itself; `backdrop-filter` blurs what lies behind it** — the most important sentence in this chapter. The frosted feel comes entirely from ②: the backdrop seen *through* the card is blurred live.

Details:

- the backdrop must be **busy** (gradients, imagery) — glass is invisible over flat color;
- in dark themes lower the white alphas (0.06–0.1), border included;
- Safari wants the `-webkit-backdrop-filter` prefix.

### A performance note

Blur is a per-pixel convolution — cost grows with radius; `backdrop-filter` additionally resamples the backdrop every frame. **Don't animate a large-area, large-radius backdrop blur**; shrink the glass region or use `will-change` when needed.

## Code Walkthrough

The demo stage is deliberately busy — two colored radial-gradients plus stripes — so the frosting shows. The left card listens only to the `box-shadow` sliders, the right only to `backdrop blur`: two independent illusions of depth.

## Exercises

1. Give a button three elevations — default / hover (rises) / active (pressed) — with layered shadows and a transition.
2. Build a glass navbar: `position: sticky` + the trio, with content sliding beneath it.
3. Explain: why does negative spread let the shadow "hide" under the card?
4. Self-check: what exactly do `filter: blur(8px)` and `backdrop-filter: blur(8px)` each blur?

**Answer sketch.** 1) higher = larger y & blur, lower alpha; active reverses; 2) the frosted header lets scrolled content show through; 3) spread shrinks the silhouette before blur softens it, so no edge escapes the card outline; 4) the element itself vs. the content behind it.
