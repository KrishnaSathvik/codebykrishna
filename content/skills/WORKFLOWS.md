# Using the skills together (multi-agent workflows)

Every skill works on its own. For bigger jobs you can split the work: one agent builds, and reviewer subagents check the result in parallel, each in its own context window. Claude Code, Cursor and Codex all support subagents.

## When it is worth it

Use subagents when:
- the job has a build step and separate review steps (audit, test, visual compare) that don't depend on each other;
- the reviews would flood the main conversation with logs, screenshots and test output;
- you want a reviewer that did not write the code.

Don't use them for small edits. Each subagent does its own model and tool work, so a multi-agent run costs more tokens and time than a single agent.

## Ground rules

1. **One editor per file.** The builder (the main agent) edits. Reviewers report. Two agents editing the same files at the same time cause conflicts.
2. **Parallel only when independent.** Audit and test can run at the same time; "fix" must wait for both.
3. **Hand-off notes, not raw logs.** Every skill ends with a `HANDOFF` block (status, changed files, checks, open issues, next step). The main agent merges these.
4. **Same safety rules everywhere.** Subagents inherit the parent's permissions. No production writes, deploys, purchases or real emails without the user's approval.

## The reviewer agents in this pack

| Agent | Mode | Uses skill | Job |
|---|---|---|---|
| `ui-auditor` | read-only | ui-audit-and-fix | Layout, responsive, accessibility and interaction findings |
| `app-tester` | may edit test files only | web-app-testing | Runs journeys and tests, reports pass/fail/blocked/not run |
| `visual-reviewer` | read-only | screenshot-to-ui | Compares the render with a reference or the previous version |

The build skills (app-ui-makeover, screenshot-to-ui, landing-page-builder, mobile-app-designer, full-app-builder, dashboard-builder, bento-component-board, micro-interactions) run in the main agent, which also applies fixes.

## Install the agents

| Tool | Skills folder | Agents folder | Agent file format |
|---|---|---|---|
| Claude Code | `.claude/skills/<id>/` | `.claude/agents/` ← `agents/claude-code/*.md` | Markdown + YAML (`name`, `description`, `tools`, `disallowedTools`, `skills`, `model`) |
| Cursor | `.cursor/skills/<id>/` or `.agents/skills/<id>/` | `.cursor/agents/` ← `agents/cursor/*.md` | Markdown + YAML (`name`, `description`, `model`, `readonly`) |
| Codex | `.agents/skills/<id>/` | `.codex/agents/` ← `agents/codex/*.toml` | TOML (`name`, `description`, `developer_instructions`) |

Notes, as of December 2026 (check each tool's docs for changes):
- **Claude Code** delegates to a subagent on its own when the task matches its `description`, or when you name it. The `skills` field preloads the skill's full text into the subagent; the skill must be installed in a skills folder. `disallowedTools: Edit, Write` blocks file-editing tools; Bash is still available, so the read-only rule is also written into the prompt.
- **Cursor** uses subagents automatically when appropriate, or when you type `/ui-auditor ...`. `readonly: true` blocks edits and state-changing shell commands. Cursor also reads `.claude/agents/`; if both folders have the same name, `.cursor/agents/` wins.
- **Codex** only starts subagents when you ask (or when an `AGENTS.md` or skill tells it to). Custom agents inherit the parent's skills and sandbox. A custom agent file can't make itself read-only, so the read-only rule lives in `developer_instructions`. Use `/agent` in the CLI to switch between agent threads.

## Ready-made flows

Paste the prompt into the main agent. Replace the parts in angle brackets.

### 1. Ship a new app (full-app-builder)
```
Use the full-app-builder skill to build <app>. Work one vertical slice at a time.
After each slice, run the app-tester and ui-auditor subagents in parallel on the new screens.
Fix their critical and high findings, re-run app-tester, then continue with the next slice.
Summarise every HANDOFF note at the end.
```

### 2. Redesign an existing app (app-ui-makeover)
```
Use the app-ui-makeover skill on <routes>. Before editing, list the flows that must keep working.
When the restyle is done, run ui-auditor and app-tester in parallel on those routes.
Fix what they report, then give me one combined report.
```

### 3. Screenshot to working UI (screenshot-to-ui → micro-interactions)
```
Use the screenshot-to-ui skill to rebuild <image> in <project>.
Then run the visual-reviewer subagent at the reference viewport and fix its top 5 differences.
Then use the micro-interactions skill for hover, focus and press states.
Finish with ui-auditor (read-only) at 390px and 1280px.
```

### 4. Landing page (landing-page-builder)
```
Use the landing-page-builder skill for <product>. Primary action: <action → destination>.
Then run ui-auditor and app-tester in parallel (app-tester: CTA links, form success and error).
Fix, re-test, and list every placeholder still on the page.
```

### 5. Dashboard (dashboard-builder)
```
Use the dashboard-builder skill with <data source>. Write the metric definitions first.
Then run app-tester to reconcile each KPI against an independent calculation for three filter
combinations, and ui-auditor on the charts and tables, in parallel. Fix and re-check.
```

### 6. Mobile screens (mobile-app-designer)
```
Use the mobile-app-designer skill for <screens> in our <stack> app.
Then run ui-auditor (touch targets, labels, safe areas, large text) and app-tester
(navigation and back behaviour, if a test runner exists) in parallel. Fix and summarise.
```

### 7. Audit-only review of a branch
```
Run ui-auditor and app-tester in parallel on the pages changed in this branch.
Do not edit anything. Give me one table: severity, where, issue, evidence, suggested fix.
```

## What multi-agent does not fix

Subagents don't make a weak instruction strong, and three agents can agree on a wrong answer. The skills are still unproven until you run the eval scenarios in `skills/<id>/evals/scenarios.json` with and without the skill and compare.
