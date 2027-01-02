// Titles and descriptions written for search results. Page headings stay as designed.

export const promptsIndex = {
  title: "Prompt packs for ChatGPT, Claude, and Gemini",
  description:
    "Copy-and-paste prompt packs for ChatGPT, Claude, and Gemini. The 2026 Wrapped pack turns Spotify, Netflix, YouTube, Google, and your year into a recap.",
};

export const skillsIndex = {
  title: "AI coding skills for Claude Code, Cursor, and Codex",
  description:
    "Download a skill, unzip it into Claude Code, Cursor, or Codex, and the agent follows it. Includes UI makeover, full app builder, screenshot to UI, and UI audit.",
};

export const guidesIndex = {
  title: "Guides on AI models, tools, and how they work",
  description:
    "Written guides on how to learn AI engineering in 2027, how Netflix, Uber and DoorDash ship AI, what happened in AI in 2026, checking your AI coding usage, prompting Claude Opus 5.6 for big projects, how ChatGPT stores data, OpenAI's wedding agents, Claude Opus 5.6, GPT-Ada, Gemini Helium, SQL window functions, RAG, AI agents, AI portfolio projects, and which AI tools are worth paying for.",
};

const skillSearch: Record<string, { title: string; description: string }> = {
  "app-ui-makeover": {
    title: "App UI Makeover for Claude Code and Cursor",
    description:
      "Restyle an existing web app without changing what it does. A downloadable skill for Claude Code, Cursor, and Codex when the interface looks dated or uneven.",
  },
  "screenshot-to-ui": {
    title: "Screenshot to UI for Claude Code and Cursor",
    description:
      "Turn a screenshot, wireframe, or Figma export into responsive working UI code. A downloadable skill for Claude Code, Cursor, and Codex.",
  },
  "landing-page-builder": {
    title: "Landing Page Builder for Claude Code and Cursor",
    description:
      "Build a landing page with real copy, a clear next step, and working buttons. A downloadable skill for Claude Code, Cursor, and Codex.",
  },
  "mobile-app-designer": {
    title: "Mobile App Designer for Claude Code and Cursor",
    description:
      "Design mobile screens and navigation for iOS, Android, React Native, Expo, or Flutter. A downloadable skill for Claude Code, Cursor, and Codex.",
  },
  "full-app-builder": {
    title: "Full App Builder for Claude Code and Cursor",
    description:
      "Plan and ship a small working app, with screens, state, and the main user flow. A downloadable skill for Claude Code, Cursor, and Codex.",
  },
  "dashboard-builder": {
    title: "Dashboard Builder for Claude Code and Cursor",
    description:
      "Build a dashboard whose KPIs, charts, tables, and filters tell the same story. A downloadable skill for Claude Code, Cursor, and Codex.",
  },
  "bento-component-board": {
    title: "Bento Component Board for Claude Code and Cursor",
    description:
      "Lay out a bento board of real UI pieces: cards, toggles, stats, and inputs. A downloadable skill for Claude Code, Cursor, and Codex.",
  },
  "micro-interactions": {
    title: "Micro-interactions for Claude Code and Cursor",
    description:
      "Add motion to buttons, menus, loading states, and toasts without slowing the page down. A downloadable skill for Claude Code, Cursor, and Codex.",
  },
  "ui-audit-and-fix": {
    title: "UI Audit and Fix for Claude Code and Cursor",
    description:
      "Find layout, mobile, and accessibility problems in an interface and fix the ones that matter. A downloadable skill for Claude Code, Cursor, and Codex.",
  },
  "web-app-testing": {
    title: "Web App Testing for Claude Code and Cursor",
    description:
      "Test a web app the way a person uses it: navigation, forms, and the bugs that show up in the browser. A skill for Claude Code, Cursor, and Codex.",
  },
};

export function skillSearchMeta(id: string, name: string, goal: string) {
  return (
    skillSearch[id] ?? {
      title: `${name} for Claude Code, Cursor, and Codex`,
      description: `${goal} A downloadable skill for Claude Code, Cursor, and Codex.`,
    }
  );
}
