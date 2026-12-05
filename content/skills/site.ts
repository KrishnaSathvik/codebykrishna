// Website-only details for each skill. The skill text itself lives in the folders next to this file
// and in catalog.json — never edit those by hand; replace them from the versioned skills source.

export type SkillSite = {
  id: string; // must match catalog.json id and the folder name
  color: string; // accent for the icon and card top edge
  share: string; // one short line for the share image, not the full goal
  icon: string; // name of an inline SVG icon in components/SkillIcon.tsx
  tags: string[]; // short chips shown on cards
  prompts: string[]; // 3 example requests people can copy
  featured?: boolean; // shown on the home page
};

export const skillSite: SkillSite[] = [
  {
    id: "app-ui-makeover",
    color: "#8b5cf6",
    share: "Modernize the interface without changing product behavior.",
    icon: "paintbrush",
    tags: ["Redesign", "Restyle", "Polish"],
    featured: true,
    prompts: [
      "Use the app-ui-makeover skill to restyle my Kanban board without breaking drag and drop or task updates.",
      "Use the app-ui-makeover skill to modernize our dated CRM dashboard. The tables are dense and overflow on phones.",
      "Use the app-ui-makeover skill to make this app look professional. Keep every route and feature working.",
    ],
  },
  {
    id: "screenshot-to-ui",
    color: "#0ea5e9",
    share: "Turn a visual reference into responsive working UI.",
    icon: "image",
    tags: ["Screenshot", "Recreate", "Responsive"],
    featured: true,
    prompts: [
      "Use the screenshot-to-ui skill to recreate this 1440px homepage screenshot in my Vue project.",
      "Use the screenshot-to-ui skill to rebuild this mobile checkout screen, and pick sensible tablet behavior.",
      "Use the screenshot-to-ui skill to turn this wireframe into a responsive page in my project.",
    ],
  },
  {
    id: "landing-page-builder",
    color: "#f97316",
    share: "Build a clear, credible page that drives action.",
    icon: "rocket",
    tags: ["Landing page", "Copy", "CTA"],
    prompts: [
      "Use the landing-page-builder skill to make a launch page for my cooking class with an email sign-up. I have no testimonials yet.",
      "Use the landing-page-builder skill to add a landing page for my CLI tool to our existing static site.",
      "Use the landing-page-builder skill to build a waitlist page for my app idea.",
    ],
  },
  {
    id: "mobile-app-designer",
    color: "#10b981",
    share: "Create usable mobile screens with strong flow.",
    icon: "phone",
    tags: ["iOS", "Android", "Navigation"],
    prompts: [
      "Use the mobile-app-designer skill to build a 5-screen Expo expense tracker with working tabs and drill-down screens.",
      "Use the mobile-app-designer skill to design Flutter onboarding that still works with the keyboard open and large text.",
      "Use the mobile-app-designer skill to make my React Native app's screens feel native on iPhone and Android.",
    ],
  },
  {
    id: "full-app-builder",
    color: "#ef4444",
    share: "Ship a real MVP, not just a mockup.",
    icon: "layers",
    tags: ["MVP", "CRUD", "Full stack"],
    featured: true,
    prompts: [
      "Use the full-app-builder skill to build a local-first task tracker where create, edit and delete all persist.",
      "Use the full-app-builder skill to build multi-user bookings with server-side checks and no double bookings.",
      "Use the full-app-builder skill to turn my app idea into a small working MVP.",
    ],
  },
  {
    id: "dashboard-builder",
    color: "#14b8a6",
    share: "Make data, charts and controls tell one story.",
    icon: "chart",
    tags: ["KPIs", "Charts", "Filters"],
    prompts: [
      "Use the dashboard-builder skill to make a sales dashboard from this CSV, with totals I can check and working filters.",
      "Use the dashboard-builder skill to build a monitoring dashboard, and label the sample data clearly.",
      "Use the dashboard-builder skill to add an analytics page to our admin panel.",
    ],
  },
  {
    id: "bento-component-board",
    color: "#ec4899",
    share: "Create a polished multi-widget component showcase.",
    icon: "grid",
    tags: ["Bento", "Widgets", "Demo"],
    prompts: [
      "Use the bento-component-board skill to build a 7-widget bento demo with working toggles, counters and search.",
      "Use the bento-component-board skill to make an animated component board I can pause for a clean screenshot.",
      "Use the bento-component-board skill to show off our UI components in one bento grid.",
    ],
  },
  {
    id: "micro-interactions",
    color: "#eab308",
    share: "Add motion that improves feedback and clarity.",
    icon: "sparkle",
    tags: ["Motion", "Feedback", "States"],
    prompts: [
      "Use the micro-interactions skill to add accessible motion to my dropdown and modal, including Escape to close.",
      "Use the micro-interactions skill to improve the save button's loading, success and error states on a slow network.",
      "Use the micro-interactions skill to make the buttons and menus in my app feel more responsive.",
    ],
  },
  {
    id: "ui-audit-and-fix",
    color: "#6366f1",
    share: "Find visual issues, fix the important ones.",
    icon: "magnifier",
    tags: ["Audit", "Accessibility", "Overflow"],
    featured: true,
    prompts: [
      "Use the ui-audit-and-fix skill to find and fix overflow and inaccessible controls on my site.",
      "Use the ui-audit-and-fix skill to audit my navigation drawer. Escape doesn't close it and focus gets lost.",
      "Use the ui-audit-and-fix skill to check my app at phone and desktop widths and fix what's broken.",
    ],
  },
  {
    id: "web-app-testing",
    color: "#64748b",
    share: "Test real user flows with clear evidence.",
    icon: "check",
    tags: ["Testing", "Browser", "Bugs"],
    prompts: [
      "Use the web-app-testing skill to test our staging task manager for create, edit, delete, validation and saving.",
      "Use the web-app-testing skill to reproduce the broken mobile checkout step without placing a real order.",
      "Use the web-app-testing skill to write browser tests for the sign-up flow.",
    ],
  },
];
