import type { MetadataRoute } from "next";
import { packs } from "@/content/packs";
import { guides } from "@/lib/guides";
import { getSkills } from "@/lib/skills";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${site.url}${p}`;
  return [
    { url: u("/"), changeFrequency: "daily", priority: 1 },
    { url: u("/prompts"), changeFrequency: "weekly", priority: 0.8 },
    { url: u("/guides"), lastModified: guides[0]?.added, changeFrequency: "weekly", priority: 0.8 },
    ...guides.map((g) => ({ url: u(`/guides/${g.slug}`), lastModified: g.added, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...packs.map((p) => ({ url: u(`/prompts/${p.slug}`), lastModified: p.published, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: u("/skills"), changeFrequency: "weekly", priority: 0.8 },
    ...getSkills().map((s) => ({ url: u(`/skills/${s.id}`), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
