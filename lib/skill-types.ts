// Types and helpers shared by server pages and client components (no fs here).

export type Skill = {
  id: string;
  name: string;
  description: string;
  goal: string;
  version: string;
  category: string;
  pairs_with: string[];
  color: string;
  share: string;
  icon: string;
  tags: string[];
  prompts: string[];
  featured: boolean;
};

export type AgentInfo = { id: string; skill: string; mode: string };

export type Flow = {
  id: string;
  title: string;
  build: string | null;
  then?: string[];
  reviewers: string[];
  parallel: boolean;
};

export type Workflows = { version: string; doc: string; agents: AgentInfo[]; workflows: Flow[] };

// "Design & UI" -> "design-ui"
export function categorySlug(category: string) {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
