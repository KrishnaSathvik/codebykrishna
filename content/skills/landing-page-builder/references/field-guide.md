# Landing Page Builder — field guide

Extra material for `SKILL.md`. Nothing here repeats it: this file adds copy patterns, performance targets, form handling, failure fixes and a hand-off format.

## Brief checklist (ask only for what is missing)

Product name · who it is for · the problem in their words · what it does · one primary action and where it goes · real proof you may use (numbers, customers, quotes, with permission) · pricing if any · tone · existing brand colours, fonts and logo.

## Headline patterns that stay honest

- **Outcome for audience:** "Track every client invoice without a spreadsheet."
- **Category plus difference:** "A notes app that works fully offline."
- **Problem then promise:** "Missed bookings cost you money. Let clients book themselves."

Rewrite test: if the headline would still be true for a competitor, make it more specific. Never add numbers, ratings or customer names that were not supplied.

## Performance targets

Google's Core Web Vitals "good" thresholds, measured at the 75th percentile of page loads: **LCP ≤ 2.5 s**, **INP ≤ 200 ms**, **CLS ≤ 0.1**.

- The hero image is usually the LCP element: size it correctly, use a modern format, and mark it high priority (for a plain `<img>`, `fetchpriority="high"`; in a framework, its image-priority option). Do not lazy-load it.
- Give every image `width` and `height` (or `aspect-ratio`) so the layout doesn't shift.
- Load at most two font families; use `font-display: swap` or the framework's font loader.
- Keep scroll animations off the critical path; never hide the headline or CTA until JavaScript runs.

## Forms that really work

| Need | Do |
|---|---|
| Waitlist or contact | Post to a real endpoint, email service or form provider the user chose |
| Validation | Check on the server too; show errors next to fields in text |
| Spam | Honeypot field or the provider's protection; rate limit server side |
| Success | Clear message, focus moved to it, no double submit |
| No backend yet | Label the form "demo" visibly and in the hand-off; don't fake success |

## Common failure modes

| Symptom | Likely cause | Fix |
|---|---|---|
| Hero looks great on desktop, huge on phone | Fixed font sizes | Use `clamp()` with a sensible minimum |
| Sticky CTA covers content or cookie banner | Fixed bar with no bottom padding | Reserve space; test with the banner open |
| Links go nowhere | `href="#"` placeholders left in | Point to real routes or list them as placeholders |
| Page shared with no preview | Missing title, description, Open Graph image | Add metadata in the framework's metadata API |
| Generic look | Default gradient plus three icon cards | Pick a direction from the audience and vary section layouts |

## Hand-off note

```
HANDOFF
skill: landing-page-builder
status: done | partial | blocked
changed: <files>
cta: <primary action → destination>
placeholders: <copy, images, links or forms still placeholder>
checks: <build, widths, form submit → pass / fail / not run>
next: ui-audit-and-fix (read-only) and web-app-testing on the CTA and form
```
