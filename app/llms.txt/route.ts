import { description as weddingDescription, title as weddingTitle } from "@/app/guides/openai-agents-wedding/share";
import { description as chatgptDataDescription, title as chatgptDataTitle } from "@/app/guides/how-chatgpt-stores-data/share";
import { description as aiYearDescription, title as aiYearTitle } from "@/app/guides/ai-in-2026/share";
import { description as claudeBuildsDescription, title as claudeBuildsTitle } from "@/app/guides/what-people-built-claude-5-6/share";
import { packs } from "@/content/packs";
import { description as csDescription, href as csHref, title as csTitle } from "@/content/cs329a";
import { guides } from "@/lib/guides";
import { getSkills } from "@/lib/skills";
import { guidesIndex, promptsIndex, skillSearchMeta, skillsIndex } from "@/lib/search";
import { site, socials } from "@/lib/site";

function link(title: string, path: string, note: string) {
  return `- [${title}](${site.url}${path}): ${note}`;
}

export function GET() {
  const guideShare: Record<string, { title: string; description: string }> = {
    "openai-agents-wedding": { title: weddingTitle, description: weddingDescription },
    "how-chatgpt-stores-data": { title: chatgptDataTitle, description: chatgptDataDescription },
    "ai-in-2026": { title: aiYearTitle, description: aiYearDescription },
    "what-people-built-claude-5-6": { title: claudeBuildsTitle, description: claudeBuildsDescription },
  };

  const guideLinks = guides.map((g) => {
    const share = guideShare[g.slug];
    return share
      ? link(share.title, `/guides/${g.slug}`, share.description)
      : link(g.title, `/guides/${g.slug}`, g.description);
  });

  const packLinks = [...packs]
    .sort((a, b) => b.published.localeCompare(a.published))
    .map((p) => link(p.seoTitle ?? `${p.titleTop} ${p.titleBottom}`, `/prompts/${p.slug}`, p.seoDescription ?? p.summary));

  const skillLinks = getSkills().map((s) => {
    const seo = skillSearchMeta(s.id, s.name, s.goal);
    return link(seo.title, `/skills/${s.id}`, seo.description);
  });

  const elsewhere = socials
    .filter((s) => s.href.startsWith("http"))
    .map((s) => `- [${s.name}](${s.href}): ${s.handle ?? site.name}`);

  const body = [
    `# ${site.name}`,
    "",
    "> Prompt packs, AI coding skills, videos and writing.",
    "",
    "Code by Krishna publishes copy-and-paste prompt packs, downloadable AI coding skills for Claude Code, Codex and Cursor, and written guides. Videos are on YouTube. Writing is on Medium and DEV.",
    "",
    "## Guides",
    "",
    link("Guides", "/guides", guidesIndex.description),
    ...guideLinks,
    "",
    "## Prompt packs",
    "",
    link("Prompt packs", "/prompts", promptsIndex.description),
    ...packLinks,
    "",
    "## Skills",
    "",
    link("Skills", "/skills", skillsIndex.description),
    ...skillLinks,
    "",
    "## Elsewhere",
    "",
    ...elsewhere,
    "- [Runtime](https://www.runtime.school/): Interactive SQL and Python lessons in the browser.",
    "",
    "## Study guide · CS329A",
    "",
    `- [${csTitle}](${csHref}): ${csDescription}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
