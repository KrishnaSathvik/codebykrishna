# Bento Component Board — field guide

Extra material for `SKILL.md`. Nothing here repeats it: this file adds layout code, a timeline pattern, capture commands, failure fixes and a hand-off format.

## Grid that keeps source order

```css
.board { display:grid; gap:16px; grid-template-columns:repeat(6, minmax(0,1fr)); }
.card  { grid-column: span 2; container-type: inline-size; }
.card--wide { grid-column: span 4; }
.card--tall { grid-row: span 2; }
@media (max-width: 900px) { .board { grid-template-columns:repeat(2, minmax(0,1fr)); } .card, .card--wide { grid-column: span 2; } }
@container (max-width: 260px) { .card .detail { display:none; } }
```

- `minmax(0,1fr)` stops long content from stretching columns.
- Container queries (`container-type` + `@container`) let a card adapt to its own width wherever it lands.
- Avoid `grid-auto-flow: dense` for interactive boards: it changes the visual order but not the keyboard order, so focus jumps around the screen.

## One clock for the whole demo

```js
const DURATION = 12000; // ms per loop
const params = new URLSearchParams(location.search);
const fixed = params.has('t') ? Math.min(Math.max(Number(params.get('t')) || 0, 0), DURATION) : null;
const start = performance.now();
function frame(now) {
  const t = fixed ?? (now - start) % DURATION;
  const p = t / DURATION;                 // 0..1
  widgets.forEach(w => w.render(p));      // every widget derives state from p only
  if (fixed === null && !reduceMotion) requestAnimationFrame(frame);
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
requestAnimationFrame(frame);
```

Rules: widgets never keep their own timers in capture mode; `render(p)` must give the same output for the same `p`; at `p = 0` and `p → 1` the board looks the same so the loop is seamless.

## Capturing stills or a video

With Playwright, open `?t=0`, `?t=3000`, `?t=6000` and screenshot each; capture the same `t` twice and compare to prove it is deterministic. For video, record a full loop in interactive mode at the target size.

## Widget ideas with real behaviour

Toggle with a status line · segmented control that filters a mini list · counter with min/max · tiny calendar with keyboard arrows · file drop zone that lists chosen files (no upload) · sparkline with focusable points · theme switch that changes the board's tokens · volume slider using a native `<input type="range">`.

## Common failure modes

| Symptom | Likely cause | Fix |
|---|---|---|
| Captures differ between runs | `Math.random()` or per-widget timers | Seed values; derive from the shared `p` |
| Loop "jumps" at the end | End state differs from start | Ease every property back to its start value |
| Manual clicks get overwritten | Timeline runs during interactive mode | Pause the timeline once the user interacts |
| Cards overflow on small screens | Fixed pixel widths inside cards | Container queries, `minmax(0,1fr)`, wrapping text |

## Hand-off note

```
HANDOFF
skill: bento-component-board
status: done | partial | blocked
widgets: <list with the behaviour each one has>
modes: interactive | capture (?t=) | reduced motion
checks: <widths, keyboard, determinism (same t twice) → pass / fail / not run>
next: micro-interactions for polish, ui-audit-and-fix (read-only) for keyboard and contrast
```
