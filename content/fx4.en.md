## Core Notes

### The transition / animation divide

A `transition` is **reactive**: it needs a state change (hover, class toggle) and knows only a start and an end.
An `animation` is **autonomous**: it plays by itself on load, defines **any number of keyframes**, and can loop, ping-pong and pause.

In one line: **transition to respond, animation to perform.**

### @keyframes: a percentage timeline

```css
@keyframes bounce {
  0%, 100% { transform: translateY(30px); }
  50%      { transform: translateY(-30px); }
}
```

Percentages are **fractions of the duration**, not pixels. The browser interpolates between adjacent keyframes — keyframes are snapshots; tweening is the browser's job. `from`/`to` equal `0%`/`100%`.

### The shorthand and its eight sub-properties

```css
animation: bounce 1.2s ease-in-out 0s infinite alternate none running;
/*         name   dur  timing      delay count   direction fill  state */
```

| Sub-property | Typical | Role |
| --- | --- | --- |
| `animation-name` | keyframes name | which snapshots |
| `animation-duration` | `1.2s` | length of one cycle |
| `animation-timing-function` | `ease-in-out` | easing **between each keyframe pair** |
| `animation-delay` | `0.3s` | wait before starting (the heart of stagger) |
| `animation-iteration-count` | `3` / `infinite` | how many cycles |
| `animation-direction` | `alternate` | ping-pong; where "breathing" comes from |
| `animation-fill-mode` | `forwards` / `backwards` | where to rest before/after |
| `animation-play-state` | `paused` | pause (hover-to-pause marquees) |

### fill-mode: fixing the snap-back

Set the demo's iteration to 1 and the ball **snaps back** to its initial style at the end — once an animation finishes, its keyframe styles are withdrawn.

- `forwards`: **stay on the last frame** after finishing;
- `backwards`: apply the first frame **before** playback starts (crucial with delay — see KA3);
- `both`: both ends.

### Four classic keyframes

```css
@keyframes spin  { to { transform: rotate(360deg); } }        /* loader */
@keyframes pulse { 50% { transform: scale(1.45); opacity: .55; } }
@keyframes shake {                                             /* error hint */
  20% { transform: translateX(-18px); } 40% { transform: translateX(14px); }
  60% { transform: translateX(-10px); } 80% { transform: translateX(6px);  }
}
```

`spin` with only `to` is legal — a missing `from` defaults to the element's current style.

## Code Walkthrough

The demo ball:

```css
.ball { animation: bounce 1.2s ease-in-out infinite alternate; }
```

Note how `alternate` pairs with the keyframes: if the keyframes already go down→up→down (0/50/100), use `normal`; if they only go down→up (0/100), let `alternate` play it back in reverse. Equivalent results — the second saves a keyframe.

## Exercises

1. Write a "breathing light": opacity ping-pongs between 0.3 and 1, 2 s per cycle, forever.
2. Hook the shake animation to failed form validation (JS adds a class; remove it on `animationend` so it can fire again).
3. Use `animation-play-state: paused` to build a marquee that pauses on hover.
4. Self-check: with `animation-direction: alternate-reverse`, which way does the *first* cycle play?

**Answer sketch.** 1) `@keyframes breathe { 50% { opacity: .3 } }` + `2s ease-in-out infinite`; 2) listen for `animationend`, remove the class; 3) `.marquee:hover { animation-play-state: paused }`; 4) backwards first (100 % → 0 %).
