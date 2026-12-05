# Dashboard Builder — field guide

Extra material for `SKILL.md`. Nothing here repeats it: this file adds a metric spec template, query traps, formatting tips, failure fixes and a hand-off format.

## Metric spec (write one per KPI before building)

```
Metric: Average order value (AOV)
Formula: sum(order_total - refunds) / count(distinct order_id)
Unit: USD, 2 decimals
Grain: one row per order
Date basis: order_created_at, reporting time zone America/Chicago
Includes: completed orders · Excludes: test orders, cancelled
Source: orders table (live) | fixture file (demo)
```

## Traps that change the numbers

| Trap | Example | Fix |
|---|---|---|
| Join fan-out | Joining orders to order_items, then summing order_total | Aggregate items first, or sum at the right grain |
| Average of averages | Mean of daily AOV ≠ period AOV | Recompute from totals: sum(revenue) / sum(orders) |
| Time zone edges | Filtering UTC timestamps with local dates loses or adds a day | Convert to the reporting zone before bucketing |
| Distinct counts across groups | Summing daily unique users ≠ monthly unique users | Count distinct over the whole period |
| Stock vs flow | Summing account balances across days | Take the end-of-period value |
| Late data | Yesterday looks low because data is still arriving | Mark recent periods provisional |

Fan-out check in SQL:

```sql
SELECT count(*) AS rows, count(DISTINCT o.id) AS orders
FROM orders o JOIN order_items i ON i.order_id = o.id;
-- rows > orders means any SUM over o.* is inflated
```

## Formatting

- Use `Intl.NumberFormat` (or the stack's equivalent) for currency, percentages and compact numbers; always show the unit.
- Show the date range and time zone near the title.
- Bar charts start at zero. Line charts may zoom, but label the axis.
- Use the chart library the project already has (for example Recharts, Chart.js, ECharts, Vega-Lite). Give every chart a text alternative: a summary line or an accessible table.

## Reconciliation script idea

Write a small script or test that loads the same fixture, computes each KPI independently (SQL or plain code), and asserts it equals what the UI's data layer returns for 3 filter combinations: all data, one segment, and an empty range.

## Common failure modes

| Symptom | Likely cause | Fix |
|---|---|---|
| KPI card disagrees with the chart | Different queries or filters | One filter state, one data function per metric |
| Numbers change on every refresh | Random demo data generated at render | Seeded fixture, labelled "sample data" |
| Empty range shows old data | Last result cached when the query returns nothing | Render the empty state explicitly |
| Tooltip only works with a mouse | Hover-only details | Add a table view or focusable points |

## Hand-off note

```
HANDOFF
skill: dashboard-builder
status: done | partial | blocked
metrics: <names with formula file or location>
data: live | cached | sample (labelled)
reconciled: <which KPIs were checked against an independent calculation>
checks: <build, tests, filter combinations → pass / fail / not run>
next: web-app-testing on filters and exports, ui-audit-and-fix (read-only) on tables and charts
```
