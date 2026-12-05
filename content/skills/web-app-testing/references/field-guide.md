# Web App Testing — field guide

Extra material for `SKILL.md`. Nothing here repeats it: this file adds Playwright patterns, flake handling, a report template, failure fixes and a hand-off format.

## Playwright patterns (adapt for Cypress or the project's runner)

```ts
import { test, expect } from '@playwright/test';

test('BOOK-004 booking survives reload', async ({ page }) => {
  await page.goto('/slots');
  await page.getByRole('button', { name: 'Book 10:00' }).click();
  await expect(page.getByRole('status')).toHaveText(/booked/i);   // web-first assertion, waits automatically
  await page.reload();
  await expect(page.getByRole('listitem', { name: /10:00/ })).toBeVisible();
});
```

- Prefer user-facing locators: `getByRole`, `getByLabel`, `getByText`; fall back to `data-testid`.
- Never use fixed sleeps (`waitForTimeout`) to fix timing; wait for a visible result instead.
- Log in once and reuse the session with `storageState`; use a separate test user per worker if tests write data.
- Turn on traces for failures (`trace: 'on-first-retry'` in the config) and open them with `npx playwright show-trace`.
- Simulate failures with `page.route('**/api/save', r => r.abort())` or a mocked error response to test error states without breaking a real server.
- Check for flakiness with `npx playwright test --repeat-each=5` on the suspect test.

## Environments

| Target | Allowed by default |
|---|---|
| Local dev server | Everything, with seeded data |
| Staging / preview | Read flows; writes only with a test account and cleanup |
| Production | Read-only smoke checks, and only with explicit permission |

## Report template

```
Environment: http://localhost:3000 @ commit abc123 · Chromium 1280x800 and 390x844
Executed: 12 · Pass: 9 · Fail: 2 · Blocked: 1 · Not run: 3
FAIL  AUTH-002  expired session shows blank page (trace: traces/auth-002.zip)
FAIL  FORM-005  double click creates two records
BLOCKED PAY-001  needs payment sandbox keys
NOT RUN  email, push notifications, Safari
Evidence levels: automated run (12), live browser look (4 screens), source reading (rest)
```

## Common failure modes

| Symptom | Likely cause | Fix |
|---|---|---|
| Test passes alone, fails in the suite | Shared data between tests | Fresh data per test; clean up |
| Random timeouts | Fixed sleeps or racing network calls | Web-first assertions; wait on the response |
| Test is green, feature is broken | Assertion checks the wrong thing (e.g. a toast, not the data) | Assert the persisted result after reload |
| Selectors break on every redesign | CSS-class selectors | Role and label locators |
| "All tests passed" with nothing run | Runner filtered everything out | Report executed counts, not just exit codes |

## Hand-off note

```
HANDOFF
skill: web-app-testing
status: done | partial | blocked
environment: <url, commit, browsers, viewports>
results: <executed / pass / fail / blocked / not run>
defects: <IDs with one line each>
files: <test files added, if any>
next: builder fixes <IDs>; re-run <command> after the fix
```
