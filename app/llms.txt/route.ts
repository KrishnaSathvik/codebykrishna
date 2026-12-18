import { packs } from "@/content/packs";
import { description as csDescription, href as csHref, title as csTitle } from "@/content/cs329a";
import { getSkills } from "@/lib/skills";
import { description as sqlDescription, title as sqlTitle } from "@/app/guides/sql-window-functions/share";
import { description as heliumDescription, title as heliumTitle } from "@/app/guides/gemini-helium/share";
import { description as limitDescription, title as limitTitle } from "@/app/guides/chatgpt-codex-shared-limit/share";
import { description as macDescription, title as macTitle } from "@/app/guides/chatgpt-can-use-your-mac/share";
import { description as builtDescription, title as builtTitle } from "@/app/guides/what-people-built/share";
import { description as skipDescription, title as skipTitle } from "@/app/guides/how-agents-skip-reasoning/share";
import { description as agentsDescription, title as agentsTitle } from "@/app/guides/how-ai-agents-plan/share";
import { description as pyramidDescription, title as pyramidTitle } from "@/app/guides/ai-tools-pyramid/share";
import { description as astraDescription, title as astraTitle } from "@/app/guides/gpt-6-3-astra/share";
import { description as samePromptDescription, title as samePromptTitle } from "@/app/guides/three-ais-same-prompt/share";
import { description as ragDescription, title as ragTitle } from "@/app/guides/how-rag-answers/share";
import { description as peopleDescription, title as peopleTitle } from "@/app/guides/what-people-told-ai/share";
import { promptsIndex, skillSearchMeta, skillsIndex } from "@/lib/search";
import { site, socials } from "@/lib/site";

function link(title: string, path: string, note: string) {
  return `- [${title}](${site.url}${path}): ${note}`;
}

export function GET() {
  const guides = [
    link(sqlTitle, "/guides/sql-window-functions", sqlDescription),
    link(heliumTitle, "/guides/gemini-helium", heliumDescription),
    link(limitTitle, "/guides/chatgpt-codex-shared-limit", limitDescription),
    link(macTitle, "/guides/chatgpt-can-use-your-mac", macDescription),
    link(builtTitle, "/guides/what-people-built", builtDescription),
    link(skipTitle, "/guides/how-agents-skip-reasoning", skipDescription),
    link(agentsTitle, "/guides/how-ai-agents-plan", agentsDescription),
    link(samePromptTitle, "/guides/three-ais-same-prompt", samePromptDescription),
    link(ragTitle, "/guides/how-rag-answers", ragDescription),
    link(peopleTitle, "/guides/what-people-told-ai", peopleDescription),
    link(
      pyramidTitle,
      "/guides/ai-tools-pyramid",
      pyramidDescription,
    ),
    link(
      astraTitle,
      "/guides/gpt-6-3-astra",
      astraDescription,
    ),
  ];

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
    ...guides,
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
