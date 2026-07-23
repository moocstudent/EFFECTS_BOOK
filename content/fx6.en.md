## Core Notes

### Why stagger works

Eight list items entering **simultaneously** read as one slab being dumped — the eye has nowhere to land. Give item *i* a delay of `i × 80ms` and the entrance becomes a **ripple**: the gaze is guided in order, content is *served* in sequence. It exploits how sensitive human vision is to the **order of motion**.

### The core formula

```css
.item {
  opacity: 0;
  animation: rise 0.5s ease-out forwards;
  animation-delay: calc(var(--i) * 80ms);
}
@keyframes rise {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: none; }
}
```

```html
<li style="--i: 0">…</li>
<li style="--i: 1">…</li>
<li style="--i: 2">…</li>
```

**`--i` is the element's seat number**; `calc()` turns it into time. Of the three implementations this is the one to prefer: one extra number in the HTML, one CSS rule for any number of items.

### The other two implementations

```css
/* 2: nth-child — pure CSS, but enumerated */
.item:nth-child(1) { animation-delay: 0ms; }
.item:nth-child(2) { animation-delay: 80ms; }
/* … unmaintainable as the list grows */
```

```js
// 3: JS-assigned — most flexible for dynamic lists
items.forEach((el, i) => el.style.setProperty("--i", i));
```

### Hide before entry — or glitch

The classic stagger bug: **items waiting out their delay stand there fully visible**, then blink and replay when their turn comes.

Two fixes (the demo uses both):

1. put `opacity: 0` in the base style (the animation overrides it);
2. `animation-fill-mode: backwards` — **apply the first keyframe during the delay**.

Write both; use `both` to also hold the final frame.

### Rhythm numbers that work

- **Per-item duration** 0.4–0.7 s, ease-out family;
- **Gap** 60–120 ms: below 40 ms the stagger is invisible, above 200 ms it drags;
- **Total** (start of the last item) shouldn't pass ~1 s — for long lists, clamp: `delay = min(i × 80, 600)ms`.

## Exercises

1. Stagger a 3×3 grid with `(row + col) × 60ms` — watch the diagonal wave.
2. Reverse the stagger (last item first) without touching the HTML — CSS only.
3. Explain why, without `backwards` fill, delayed items "show the end state, then blink back".
4. Self-check: 12 items, 100 ms gap, 0.5 s each — when does the last one finish?

**Answer sketch.** 1) row+col orders by anti-diagonal; 2) `animation-delay: calc((var(--n) - var(--i)) * 80ms)` with `--n` the count; 3) during the delay no animation styles apply, so the base/final style shows; 4) 11×100 ms + 500 ms = 1.6 s.
