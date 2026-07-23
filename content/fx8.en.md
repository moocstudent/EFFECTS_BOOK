## Core Notes

### filter: a pixel post-processing chain

`filter` post-processes an element's pixels **after it is painted** — the same lineage as an image editor's adjustment layers:

```css
filter: blur(4px) saturate(1.4) hue-rotate(90deg) contrast(1.2) grayscale(0.5);
```

| Function | Range | Intuition |
| --- | --- | --- |
| `blur(px)` | ≥0 | Gaussian blur |
| `brightness(x)` | 1 = as-is | multiplicative lighten/darken |
| `contrast(x)` | 1 = as-is | stretch/squash tonal range |
| `saturate(x)` | 0 = grey | saturation |
| `hue-rotate(deg)` | 0–360° | walk the color wheel |
| `grayscale(x)` / `sepia(x)` | 0–1 | desaturate / age |
| `invert(x)` | 0–1 | negative |
| `drop-shadow(...)` | like shadows | a shadow that follows the **alpha silhouette** |

Two essentials:

1. **The chain runs left to right** — `grayscale(1) sepia(1)` ≠ `sepia(1) grayscale(1)`;
2. `drop-shadow` ≠ `box-shadow`: the former hugs a PNG/SVG's **opaque outline**, the latter only casts a rectangle.

### hue-rotate and the color wheel

Put colors on the HSL wheel; `hue-rotate(120deg)` advances every pixel's hue by 120°: red→green, green→blue. Drag the demo's hue slider — the "poster" recolors wholesale while its light-dark structure stays put. **Reskin without restructure**: the cheap theming trick.

### mix-blend-mode: per-pixel math between layers

Filters process one element; blend modes define the **relationship between stacked layers**. Per channel (0–1):

```
multiply  : C = A × B            darkens where stacked (paint)
screen    : C = 1 − (1−A)(1−B)   brightens where stacked (light)
overlay   : multiply in darks, screen in lights — adds contrast
difference: C = |A − B|          complements — glitch aesthetics
```

The demo's three solid circles: under `multiply` the overlaps deepen like mixing paint; under `screen` they brighten like crossing beams. **Paint model vs. light model** — that one pair of intuitions derives most of the modes.

### isolation: keep the blending inside

Blending applies across the **whole stacking context** by default — the circles could blend with the page background too. Hence:

```css
.blend-box { isolation: isolate; }
```

creates a private blending boundary, fencing the effect inside the container (exactly what the demo does).

## Code Walkthrough

The classic duotone recipe — reproducible against the demo sliders:

```css
.duotone {
  filter: grayscale(1) contrast(1.2) sepia(1) hue-rotate(170deg) saturate(3);
}
/* desaturate for structure → contrast → sepia base → rotate to target hue → saturate */
```

## Exercises

1. Avatar list: inactive grey, full color on hover — `grayscale(1) → 0` with a transition.
2. Use `difference` to build a glitch headline whose text complements its background.
3. Explain why `drop-shadow` can cast a shaped shadow for a PNG icon while `box-shadow` cannot.
4. Self-check: under `multiply`, a white layer over any color yields what?

**Answer sketch.** 1) remember to transition the filter itself; 2) text layer with `mix-blend-mode: difference` over color; 3) drop-shadow reads the alpha silhouette, box-shadow the box rectangle; 4) white = 1, so C = B — effectively transparent.
