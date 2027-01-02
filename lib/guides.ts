import { added as learnAdded, description as learnDescription, title as learnTitle } from "@/app/guides/learn-ai-engineering-2027/share";
import { added as casesAdded, description as casesDescription, title as casesTitle } from "@/app/guides/ai-engineering-case-studies/share";
import { added as promptOpusAdded, description as promptOpusDescription, title as promptOpusTitle } from "@/app/guides/prompt-claude-opus-5-6/share";
import { added as usageAdded, description as usageDescription, title as usageTitle } from "@/app/guides/ai-coding-usage/share";
import { added as weddingAdded, description as weddingDescription, title as weddingTitle } from "@/app/guides/openai-agents-wedding/share";
import { added as chatgptDataAdded, description as chatgptDataDescription, title as chatgptDataTitle } from "@/app/guides/how-chatgpt-stores-data/share";
import { added as aiYearAdded, description as aiYearDescription, title as aiYearTitle } from "@/app/guides/ai-in-2026/share";
import { added as claudeBuildsAdded, description as claudeBuildsDescription, title as claudeBuildsTitle } from "@/app/guides/what-people-built-claude-5-6/share";
import { added as portfolioAdded, description as portfolioDescription, title as portfolioTitle } from "@/app/guides/ai-portfolio-projects/share";
import { added as claude56Added, description as claude56Description, title as claude56Title } from "@/app/guides/claude-opus-sonnet-5-6/share";
import { added as voyagerAdded, description as voyagerDescription, title as voyagerTitle } from "@/app/guides/openai-voyager/share";
import { added as sqlAdded, description as sqlDescription, title as sqlTitle } from "@/app/guides/sql-window-functions/share";
import { added as heliumAdded, description as heliumDescription, title as heliumTitle } from "@/app/guides/gemini-helium/share";
import { added as limitAdded, description as limitDescription, title as limitTitle } from "@/app/guides/chatgpt-codex-shared-limit/share";
import { added as macAdded, description as macDescription, title as macTitle } from "@/app/guides/chatgpt-can-use-your-mac/share";
import { added as builtAdded, description as builtDescription, title as builtTitle } from "@/app/guides/what-people-built/share";
import { added as skipAdded, description as skipDescription, title as skipTitle } from "@/app/guides/how-agents-skip-reasoning/share";
import { added as agentsAdded, description as agentsDescription, title as agentsTitle } from "@/app/guides/how-ai-agents-plan/share";
import { added as samePromptAdded, description as samePromptDescription, title as samePromptTitle } from "@/app/guides/three-ais-same-prompt/share";
import { added as ragAdded, description as ragDescription, title as ragTitle } from "@/app/guides/how-rag-answers/share";
import { added as peopleAdded, description as peopleDescription, title as peopleTitle } from "@/app/guides/what-people-told-ai/share";
import { added as pyramidAdded, description as pyramidDescription, title as pyramidTitle } from "@/app/guides/ai-tools-pyramid/share";
import { added as astraAdded, description as astraDescription, title as astraTitle } from "@/app/guides/gpt-6-3-astra/share";

export type Guide = {
  slug: string;
  added: string;
  title: string;
  description: string;
  line: string;
  rest: string;
  logos: string[];
};

export const HOME_GUIDE_COUNT = 3;

// Newest first. Same-day order matches when each guide went up.
export const guides: Guide[] = [
  {
    slug: "learn-ai-engineering-2027",
    added: learnAdded,
    title: learnTitle,
    description: learnDescription,
    line: "How to learn AI",
    rest: "engineering in 2027.",
    logos: [
      "/guides/how-rag-answers/logos/python.svg",
      "/guides/how-rag-answers/logos/huggingface.svg",
      "/guides/ai-tools-pyramid/logos/t/claude.svg",
    ],
  },
  {
    slug: "ai-engineering-case-studies",
    added: casesAdded,
    title: casesTitle,
    description: casesDescription,
    line: "How Netflix, Uber",
    rest: "and DoorDash ship AI.",
    logos: [
      "/guides/ai-engineering-case-studies/logos/netflix.svg",
      "/guides/ai-engineering-case-studies/logos/uber.svg",
      "/guides/ai-engineering-case-studies/logos/doordash.svg",
    ],
  },
  {
    slug: "prompt-claude-opus-5-6",
    added: promptOpusAdded,
    title: promptOpusTitle,
    description: promptOpusDescription,
    line: "How to prompt Claude",
    rest: "Opus 5.6 for big projects.",
    logos: [
      "/guides/what-people-told-ai/logos/anthropic.svg",
      "/guides/ai-tools-pyramid/logos/t/claude.svg",
      "/guides/ai-tools-pyramid/logos/t/claudecode.svg",
    ],
  },
  {
    slug: "ai-coding-usage",
    added: usageAdded,
    title: usageTitle,
    description: usageDescription,
    line: "How to check your",
    rest: "2026 AI coding usage.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/claudecode.svg",
      "/guides/ai-tools-pyramid/logos/t/codex.png",
      "/guides/ai-tools-pyramid/logos/t/cursor.svg",
    ],
  },
  {
    slug: "ai-in-2026",
    added: aiYearAdded,
    title: aiYearTitle,
    description: aiYearDescription,
    line: "What happened in AI",
    rest: "in 2026.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
      "/guides/ai-tools-pyramid/logos/t/claude.svg",
      "/guides/ai-tools-pyramid/logos/t/gemini.svg",
    ],
  },
  {
    slug: "openai-agents-wedding",
    added: weddingAdded,
    title: weddingTitle,
    description: weddingDescription,
    line: "What happened when OpenAI's",
    rest: "agents held a wedding.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
      "/guides/ai-tools-pyramid/logos/t/codex.png",
      "/guides/ai-tools-pyramid/logos/t/github.svg",
    ],
  },
  {
    slug: "how-chatgpt-stores-data",
    added: chatgptDataAdded,
    title: chatgptDataTitle,
    description: chatgptDataDescription,
    line: "How ChatGPT stores data",
    rest: "for 1 billion people.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
      "/guides/how-rag-answers/logos/postgresql.svg",
      "/guides/how-rag-answers/logos/python.svg",
    ],
  },
  {
    slug: "what-people-built-claude-5-6",
    added: claudeBuildsAdded,
    title: claudeBuildsTitle,
    description: claudeBuildsDescription,
    line: "What people built",
    rest: "with Claude 5.6.",
    logos: [
      "/guides/what-people-told-ai/logos/anthropic.svg",
      "/guides/ai-tools-pyramid/logos/t/claude.svg",
      "/guides/ai-tools-pyramid/logos/t/claudecode.svg",
    ],
  },
  {
    slug: "ai-portfolio-projects",
    added: portfolioAdded,
    title: portfolioTitle,
    description: portfolioDescription,
    line: "4 AI projects that match",
    rest: "real job posts.",
    logos: [
      "/guides/how-rag-answers/logos/python.svg",
      "/guides/ai-tools-pyramid/logos/t/github.svg",
      "/guides/ai-tools-pyramid/logos/t/claude.svg",
      "/guides/ai-tools-pyramid/logos/t/cursor.svg",
      "/guides/ai-tools-pyramid/logos/t/vscode.svg",
    ],
  },
  {
    slug: "claude-opus-sonnet-5-6",
    added: claude56Added,
    title: claude56Title,
    description: claude56Description,
    line: "Claude Opus 5.6 and",
    rest: "Sonnet 5.6 are out.",
    logos: [
      "/guides/what-people-told-ai/logos/anthropic.svg",
      "/guides/ai-tools-pyramid/logos/t/claude.svg",
      "/guides/ai-tools-pyramid/logos/t/claudecode.svg",
    ],
  },
  {
    slug: "openai-voyager",
    added: voyagerAdded,
    title: voyagerTitle,
    description: voyagerDescription,
    line: "Why you can't use",
    rest: "GPT-Ada yet.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
      "/guides/ai-tools-pyramid/logos/t/codex.png",
      "/guides/ai-tools-pyramid/logos/t/github.svg",
    ],
  },
  {
    slug: "sql-window-functions",
    added: sqlAdded,
    title: sqlTitle,
    description: sqlDescription,
    line: "How SQL window functions",
    rest: "work on real data.",
    logos: [
      "/guides/how-rag-answers/logos/postgresql.svg",
      "/guides/ai-tools-pyramid/logos/t/duckdb.svg",
      "/guides/ai-tools-pyramid/logos/t/snowflake.svg",
    ],
  },
  {
    slug: "gemini-helium",
    added: heliumAdded,
    title: heliumTitle,
    description: heliumDescription,
    line: "Gemini Helium costs the same",
    rest: "and uses fewer tokens.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/gemini.svg",
      "/guides/ai-tools-pyramid/logos/t/antigravity.svg",
      "/guides/ai-tools-pyramid/logos/t/vscode.svg",
    ],
  },
  {
    slug: "chatgpt-codex-shared-limit",
    added: limitAdded,
    title: limitTitle,
    description: limitDescription,
    line: "ChatGPT and Codex",
    rest: "now share one limit.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
      "/guides/ai-tools-pyramid/logos/t/codex.png",
      "/guides/ai-tools-pyramid/logos/t/github.svg",
    ],
  },
  {
    slug: "chatgpt-can-use-your-mac",
    added: macAdded,
    title: macTitle,
    description: macDescription,
    line: "ChatGPT can now",
    rest: "use your Mac.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
      "/guides/ai-tools-pyramid/logos/t/codex.png",
      "/guides/chatgpt-can-use-your-mac/skydive.png",
    ],
  },
  {
    slug: "what-people-built",
    added: builtAdded,
    title: builtTitle,
    description: builtDescription,
    line: "What people built",
    rest: "with GPT-6.3 Astra.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
      "/guides/ai-tools-pyramid/logos/t/github.svg",
      "/guides/ai-tools-pyramid/logos/t/copilot.svg",
    ],
  },
  {
    slug: "how-agents-skip-reasoning",
    added: skipAdded,
    title: skipTitle,
    description: skipDescription,
    line: "How agents skip",
    rest: "reasoning twice.",
    logos: [
      "/guides/how-rag-answers/logos/arxiv.svg",
      "/guides/ai-tools-pyramid/logos/t/github.svg",
      "/guides/how-rag-answers/logos/python.svg",
    ],
  },
  {
    slug: "how-ai-agents-plan",
    added: agentsAdded,
    title: agentsTitle,
    description: agentsDescription,
    line: "How AI agents plan",
    rest: "and check their work.",
    logos: [
      "/guides/what-people-told-ai/logos/anthropic.svg",
      "/guides/how-rag-answers/logos/arxiv.svg",
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
    ],
  },
  {
    slug: "three-ais-same-prompt",
    added: samePromptAdded,
    title: samePromptTitle,
    description: samePromptDescription,
    line: "Which AI built",
    rest: "the better website.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/claude.svg",
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
      "/guides/ai-tools-pyramid/logos/t/gemini.svg",
    ],
  },
  {
    slug: "how-rag-answers",
    added: ragAdded,
    title: ragTitle,
    description: ragDescription,
    line: "How RAG answers",
    rest: "from your documents.",
    logos: [
      "/guides/how-rag-answers/logos/huggingface.svg",
      "/guides/how-rag-answers/logos/python.svg",
      "/guides/how-rag-answers/logos/postgresql.svg",
      "/guides/how-rag-answers/logos/arxiv.svg",
      "/guides/ai-tools-pyramid/logos/t/github.svg",
      "/guides/ai-tools-pyramid/logos/t/vscode.svg",
    ],
  },
  {
    slug: "what-people-told-ai",
    added: peopleAdded,
    title: peopleTitle,
    description: peopleDescription,
    line: "What half a million people",
    rest: "told AI.",
    logos: [
      "/guides/what-people-told-ai/logos/anthropic.svg",
      "/guides/ai-tools-pyramid/logos/t/claude.svg",
      "/guides/ai-tools-pyramid/logos/t/duckdb.svg",
      "/guides/what-people-told-ai/logos/python.svg",
      "/guides/what-people-told-ai/logos/parquet.svg",
      "/guides/what-people-told-ai/logos/creativecommons.svg",
    ],
  },
  {
    slug: "ai-tools-pyramid",
    added: pyramidAdded,
    title: pyramidTitle,
    description: pyramidDescription,
    line: "Which AI tools",
    rest: "are worth paying for.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/claude.svg",
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
      "/guides/ai-tools-pyramid/logos/t/gemini.svg",
      "/guides/ai-tools-pyramid/logos/t/cursor.svg",
      "/guides/ai-tools-pyramid/logos/t/supabase.svg",
      "/guides/ai-tools-pyramid/logos/t/vercel.png",
    ],
  },
  {
    slug: "gpt-6-3-astra",
    added: astraAdded,
    title: astraTitle,
    description: astraDescription,
    line: "GPT-6.3 Astra",
    rest: "can watch and listen.",
    logos: [
      "/guides/ai-tools-pyramid/logos/t/chatgpt.svg",
      "/guides/ai-tools-pyramid/logos/t/claude.svg",
      "/guides/ai-tools-pyramid/logos/t/gemini.svg",
    ],
  },
];

export function homeGuides() {
  return guides.slice(0, HOME_GUIDE_COUNT);
}
