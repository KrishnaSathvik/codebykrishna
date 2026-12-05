# Full App Builder — field guide

Extra material for `SKILL.md`. Nothing here repeats it: this file adds stack choices, secret handling, code patterns, failure fixes and a hand-off format.

## Picking storage and auth for the scope

| What the user needs | Reasonable default | Say clearly |
|---|---|---|
| A demo on one device | Local storage or SQLite file | "Data stays on this device; no accounts." |
| A few users, one owner each | Hosted Postgres or SQLite with a server, plus a managed auth provider | Which provider, which environment variables |
| Shared data between users | Postgres with row-level ownership checks on the server | Who can read and write what |
| Payments | The provider's hosted checkout and webhooks | Test mode only until the user goes live |

Use what the repo already has before adding anything. Don't add a queue, cache or second database to an MVP without a reason you can name.

## Secrets: what reaches the browser

- **Next.js:** any variable starting with `NEXT_PUBLIC_` is bundled into browser code. Server-only keys must not have that prefix.
- **Vite:** variables starting with `VITE_` are exposed to the client.
- **Expo:** `EXPO_PUBLIC_` variables are embedded in the app.

Commit a `.env.example` with names and comments only. Never print real values in logs, errors or the hand-off.

## Patterns to copy

Ownership check on the server (pseudo-code, adapt to your ORM):

```ts
const note = await db.note.findFirst({ where: { id, ownerId: session.userId } });
if (!note) return notFound();          // same response for "missing" and "not yours"
```

Prevent double booking in the database, not only in the UI:

```sql
CREATE UNIQUE INDEX one_booking_per_slot ON bookings (slot_id) WHERE status = 'confirmed';
```

Then catch the unique-violation error and show "That slot was just taken."

## Feature matrix example

| Feature | Storage | Auth check | Test | Status |
|---|---|---|---|---|
| Sign in | provider | — | manual | real |
| Create booking | `bookings` table | owner = session user | integration | real |
| Email confirmation | — | — | — | not built |
| Calendar sync | — | — | — | not built |

## Common failure modes

| Symptom | Likely cause | Fix |
|---|---|---|
| Works for you, other users see your data | Queries not scoped by owner | Scope every read and write on the server |
| Data gone after refresh | State kept only in memory | Persist, then reload to prove it |
| Duplicate records on double click | No busy state, no idempotency | Disable while saving; unique constraint or idempotency key |
| Build passes, page crashes | Server-only code imported in a client component | Split modules; keep secrets server side |
| Migration broke existing data | Destructive change without backup | Additive migrations first; back up before destructive ones |

## Hand-off note

```
HANDOFF
skill: full-app-builder
status: done | partial | blocked
journeys: <which work end to end>
data: <tables or stores, where they live>
env: <variable names needed, no values>
checks: <install, build, tests, manual journey → pass / fail / not run>
not built: <features listed as demo or missing>
next: web-app-testing on the journeys above, ui-audit-and-fix (read-only) on key screens
```
