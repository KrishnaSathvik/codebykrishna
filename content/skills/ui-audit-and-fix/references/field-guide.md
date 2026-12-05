# UI Audit and Fix — field guide

Extra material for `SKILL.md`. Nothing here repeats it: this file adds tooling, a fix lookup table, a finding template and a hand-off format.

## Tools that help (use what is available)

- **axe-core** in tests: `@axe-core/playwright` (`new AxeBuilder({ page }).analyze()`), `jest-axe`, or the axe browser extension.
- **Lighthouse** accessibility and best-practice audits (Chrome DevTools or CLI).
- **Keyboard walk:** Tab through the page from the address bar; note every stop, missing stop and invisible focus.
- **Zoom and reflow:** browser zoom to 200% and 400%, and a 320 px wide window.
- **Contrast:** DevTools colour picker or any WCAG contrast checker.

Automated tools catch only part of the problems. Treat a clean axe run as "no detectable issues", not "accessible".

## Fix lookup

| Finding | Usual cause | Typical fix |
|---|---|---|
| Icon button has no name | Only an SVG inside `<button>` | `aria-label="Close"` or visually hidden text |
| Clickable `div` not reachable by keyboard | `onClick` on a non-interactive element | Use `<button>` or `<a href>` |
| Focus ring missing | `outline: none` in a reset | Add a `:focus-visible` outline with 3:1 contrast |
| Focused field hidden under a sticky header | Page scrolls without an offset | `scroll-padding-top` equal to the header height |
| Horizontal scroll on phones | Long URLs or words; flex child with min-content width | `overflow-wrap: anywhere`; `min-width: 0` on the flex child |
| Bottom bar covers content on mobile | `100vh` on mobile browsers | `100dvh` or padding equal to the bar |
| Error only shown in red | Colour is the only signal | Add text and an icon; link the message with `aria-describedby` |
| Modal leaves focus behind | No focus management | Native `<dialog>` with `showModal()`, or move focus in and back out |
| Images without alternatives | Missing `alt` | Describe meaningful images; `alt=""` for decorative ones |

## Finding template

```
ID: UI-007
Severity: High
Where: /checkout, 390x844, iOS Safari 18 (or "source only")
Steps: 1) Add an item 2) Open checkout 3) Focus the email field
Expected: field visible above the keyboard
Observed: field hidden behind the sticky total bar
Evidence: screenshot ui-007.png | inferred from CSS (fixed bar, no padding)
Fix: bottom padding = bar height; scroll-margin on inputs
Status: fixed and rechecked at 320/390/768 | open | unverified
```

## Audit-only mode

When run as a reviewer (for example the `ui-auditor` agent), do not edit files. Return the findings table and the hand-off note; the builder applies fixes.

## Hand-off note

```
HANDOFF
skill: ui-audit-and-fix
mode: audit-only | audit-and-fix
status: done | partial | blocked
findings: <counts by severity; table attached>
fixed: <IDs fixed and rechecked>
unverified: <IDs inferred from source only>
next: builder fixes <IDs> | web-app-testing to confirm journeys still pass
```
