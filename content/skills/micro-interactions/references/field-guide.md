# Micro-interactions — field guide

Extra material for `SKILL.md`. Nothing here repeats it: this file adds code patterns, a token reference, failure fixes and a hand-off format.

## Material 3 duration tokens (for reference)

Material Design 3 defines duration tokens in four groups. Use the project's own tokens if it has them.

| Group | Tokens | Values |
|---|---|---|
| Short | short1–short4 | 50, 100, 150, 200 ms |
| Medium | medium1–medium4 | 250, 300, 350, 400 ms |
| Long | long1–long4 | 450, 500, 550, 600 ms |
| Extra long | extraLong1–extraLong4 | 700, 800, 900, 1000 ms |

Easing rule of thumb: things **entering** decelerate (start fast, settle slowly); things **leaving** accelerate and can be shorter than the entrance.

## Patterns to copy

Pressed feedback that never delays the click:

```css
.btn { transition: transform 100ms ease-out, background-color 150ms ease-out; }
.btn:active { transform: scale(.97); }
@media (prefers-reduced-motion: reduce) { .btn { transition: background-color 150ms linear; } .btn:active { transform:none; } }
```

Expand and collapse without animating `height: auto`:

```css
.panel { display:grid; grid-template-rows:0fr; transition:grid-template-rows 250ms ease; }
.panel[data-open="true"] { grid-template-rows:1fr; }
.panel > .inner { overflow:hidden; }
```

Async button that can't double submit:

```js
async function onSave() {
  if (btn.getAttribute('aria-busy') === 'true') return;
  btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
  try { await save(); status.textContent = 'Saved'; }
  catch { status.textContent = 'Could not save. Try again.'; }
  finally { btn.removeAttribute('aria-busy'); btn.disabled = false; }
}
// status is an element with role="status" (polite live region)
```

Interruptible animation with the Web Animations API: keep the returned `Animation`, call `anim.cancel()` or `anim.reverse()` when the user changes their mind instead of starting a second animation.

In React with Motion (Framer Motion), `useReducedMotion()` returns the user's setting; switch movement to an opacity change when it is true.

## Common failure modes

| Symptom | Likely cause | Fix |
|---|---|---|
| Janky expand on long lists | Animating `height`, `top` or `width` | Use `transform`/`opacity` or the grid-rows pattern |
| Focus jumps after a list reorders | Items re-keyed or re-created | Stable keys; move focus deliberately |
| "Saved" shows, then an error | Success shown before the request finished | Show success only after the response |
| Animation stutters on cheap phones | Large blurred shadows or filters animated | Animate a pre-rendered layer's opacity instead |
| Toast disappears before it can be read | Short fixed timeout | Longer time, pause on hover/focus, keep errors until dismissed |

## Hand-off note

```
HANDOFF
skill: micro-interactions
status: done | partial | blocked
controls: <which components gained which states>
timing: <durations and easing used, or tokens>
checks: <keyboard, reduced motion, repeated input, slow network → pass / fail / not run>
next: ui-audit-and-fix (read-only) for focus and announcements
```
