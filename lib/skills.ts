// Server-only: reads the skill files from content/skills at build time.
import fs from "node:fs";
import path from "node:path";
import { skillSite } from "@/content/skills/site";
import type { Skill, Workflows } from "./skill-types";

const ROOT = path.join(process.cwd(), "content", "skills");

type CatalogEntry = {
  id: string;
  name: string;
  description: string;
  goal: string;
  version: string;
  category: string;
  pairs_with?: string[];
};

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8")) as T;
}

export function getSkills(): Skill[] {
  const catalog = readJson<CatalogEntry[]>("catalog.json");
  return catalog.map((c) => {
    const s = skillSite.find((x) => x.id === c.id);
    if (!s) throw new Error(`content/skills/site.ts has no entry for "${c.id}"`);
    return {
      id: c.id,
      name: c.name,
      description: c.description,
      goal: c.goal,
      version: c.version,
      category: c.category,
      pairs_with: c.pairs_with ?? [],
      color: s.color,
      share: s.share,
      icon: s.icon,
      tags: s.tags,
      prompts: s.prompts,
      featured: Boolean(s.featured),
    };
  });
}

export function getWorkflows(): Workflows {
  return readJson<Workflows>("workflows.json");
}

// Every file in a folder, relative to it, sorted with SKILL.md and README.md first.
function listFiles(dir: string, base = ""): string[] {
  const out: string[] = [];
  for (const e of fs.readdirSync(path.join(dir, base), { withFileTypes: true })) {
    if (e.name.startsWith(".")) continue;
    const rel = base ? `${base}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...listFiles(dir, rel));
    else out.push(rel);
  }
  return out;
}

const fileOrder = (f: string) => (f === "SKILL.md" ? 0 : f === "README.md" ? 1 : f.includes("/") ? 2 : 1);

export function getSkill(id: string) {
  const skill = getSkills().find((s) => s.id === id);
  if (!skill) return undefined;
  const dir = path.join(ROOT, id);
  const raw = fs.readFileSync(path.join(dir, "SKILL.md"), "utf8");
  const files = listFiles(dir).sort((a, b) => fileOrder(a) - fileOrder(b) || a.localeCompare(b));
  // The ZIP script adds the shared LICENSE to every skill folder.
  if (!files.includes("LICENSE")) files.push("LICENSE");
  return { ...skill, raw, files };
}
