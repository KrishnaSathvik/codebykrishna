# App UI Makeover — field guide

Extra material for `SKILL.md`. Nothing here repeats it: this file adds stack notes, a worked example, failure fixes and a hand-off format.

## Good requests versus vague ones

| Vague | Better |
|---|---|
| "Make it look modern." | "Refresh the settings and billing pages. Keep every route and form. Calmer colours, clearer headings, consistent buttons." |
| "Redesign the dashboard." | "The dashboard feels cluttered. Group the cards by task, keep all metrics, and make it work at 390px wide." |

If the request is vague, write down the direction you chose in one or two lines before editing.

## Where tokens live, by stack

- **Plain CSS / CSS modules:** custom properties on `:root`, plus a `[data-theme="dark"]` block or a `prefers-color-scheme` media query.
- **Tailwind v3:** `theme.extend` in `tailwind.config.*`. **Tailwind v4:** an `@theme { ... }` block in your main CSS file. Map utilities to semantic names rather than raw colours.
- **shadcn/ui:** it is already token-driven (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--ring`). Change the variables before touching component classes.
- **MUI / Chakra / Mantine:** change the theme object, not individual `sx`/`style` props.
- **Native or React Native:** a single theme module that screens import, not per-screen colour literals.

## Worked example: one token layer, one button

```css
:root {
  --surface: #ffffff; --surface-muted: #f4f4f5;
  --text: #18181b;   --text-muted: #52525b;
  --border: #e4e4e7; --accent: #2563eb; --danger: #dc2626;
  --focus: #2563eb;  --radius: 10px;
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-6: 24px;
}
.btn { display:inline-flex; align-items:center; gap:var(--space-2);
  min-height:40px; padding:0 var(--space-4); border-radius:var(--radius);
  border:1px solid transparent; font:inherit; cursor:pointer; }
.btn--primary { background:var(--accent); color:#fff; }
.btn--secondary { background:var(--surface); color:var(--text); border-color:var(--border); }
.btn:focus-visible { outline:2px solid var(--focus); outline-offset:2px; }
.btn[aria-busy="true"], .btn:disabled { opacity:.6; cursor:not-allowed; }
```

Then replace the old one-off button classes everywhere, keeping each existing `onClick`, `type` and `aria-*` attribute exactly as it was. Check contrast for each text/background pair you defined, in light and dark mode.

## Common failure modes

| Symptom after the makeover | Likely cause | Fix |
|---|---|---|
| Dark mode has invisible text | New hex values hard-coded in components | Move colours back to tokens; define both modes |
| Tests fail on "element not found" | Visible labels or `data-testid` changed | Restore labels; change copy only when asked |
| One page still looks old | Page-level overrides beat the new primitives | Remove the overrides rather than adding stronger ones |
| Layout jumps while loading | New skeletons are a different size from the content | Give skeletons the final dimensions |
| Focus ring disappeared | A reset added `outline: none` | Use a `:focus-visible` style instead |

## Hand-off note

When another agent (an auditor or tester) continues after you, end with:

```
HANDOFF
skill: app-ui-makeover
status: done | partial | blocked
changed: <files or components>
preserved: <routes, forms and flows you checked still work>
checks: <command or check → pass / fail / not run>
open: <known gaps, unverified screens>
next: ui-audit-and-fix (read-only audit) and web-app-testing on <routes>
```
