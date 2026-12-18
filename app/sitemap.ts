import type { MetadataRoute } from "next";
import { packs } from "@/content/packs";
import { getSkills } from "@/lib/skills";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${site.url}${p}`;
  return [
    { url: u("/"), changeFrequency: "daily", priority: 1 },
    { url: u("/prompts"), changeFrequency: "weekly", priority: 0.8 },
    { url: u("/guides/sql-window-functions"), lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/gemini-helium"), lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/chatgpt-codex-shared-limit"), lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/chatgpt-can-use-your-mac"), lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/what-people-built"), lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/how-agents-skip-reasoning"), lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/how-ai-agents-plan"), lastModified: "2026-12-13", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/three-ais-same-prompt"), lastModified: "2026-12-12", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/how-rag-answers"), lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/what-people-told-ai"), lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/ai-tools-pyramid"), lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.8 },
    { url: u("/guides/gpt-6-3-astra"), lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.8 },
    ...packs.map((p) => ({ url: u(`/prompts/${p.slug}`), lastModified: p.published, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: u("/skills"), changeFrequency: "weekly", priority: 0.8 },
    ...getSkills().map((s) => ({ url: u(`/skills/${s.id}`), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
