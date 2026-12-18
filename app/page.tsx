import type { Metadata } from "next";
import Link from "next/link";
import PackCard from "@/components/PackCard";
import VideoCard from "@/components/VideoCard";
import FollowGrid from "@/components/FollowGrid";
import SkillCard from "@/components/SkillCard";
import RuntimeSchool from "@/components/RuntimeSchool";
import Cs329aStudy from "@/components/Cs329aStudy";
import { packs } from "@/content/packs";
import { description as sqlDescription } from "@/app/guides/sql-window-functions/share";
import { description as heliumDescription } from "@/app/guides/gemini-helium/share";
import { description as limitDescription } from "@/app/guides/chatgpt-codex-shared-limit/share";
import { description as macDescription } from "@/app/guides/chatgpt-can-use-your-mac/share";
import { description as builtDescription } from "@/app/guides/what-people-built/share";
import { description as skipDescription } from "@/app/guides/how-agents-skip-reasoning/share";
import { description as agentsDescription } from "@/app/guides/how-ai-agents-plan/share";
import { description as astraDescription } from "@/app/guides/gpt-6-3-astra/share";
import { description as samePromptDescription } from "@/app/guides/three-ais-same-prompt/share";
import { description as ragDescription } from "@/app/guides/how-rag-answers/share";
import { description as peopleDescription } from "@/app/guides/what-people-told-ai/share";
import { getLatestArticles, getLatestVideos, shortDate } from "@/lib/feeds";
import { getSkills } from "@/lib/skills";

export const revalidate = 10800; // refresh feeds every 3 hours

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [videos, articles] = await Promise.all([getLatestVideos(3), getLatestArticles(6)]);
  const latestPack = [...packs].sort((a, b) => b.published.localeCompare(a.published))[0];
  const [first, ...rest] = videos;
  const featured = getSkills().filter((s) => s.featured);

  return (
    <>
      <h1 className="sr">Code by Krishna</h1>
      <section className="sec">
        <div className="sh">
          <h2>Guides</h2>
        </div>
        <div className="packs">
        <Link className="pack" href="/guides/sql-window-functions">
          <div className="l">
            <h3>
              How SQL window functions
              <br />
              <span>work on real data.</span>
            </h3>
            <p>{sqlDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/how-rag-answers/logos/postgresql.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/duckdb.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/snowflake.svg" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/gemini-helium">
          <div className="l">
            <h3>
              Gemini Helium costs the same
              <br />
              <span>and uses fewer tokens.</span>
            </h3>
            <p>{heliumDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/ai-tools-pyramid/logos/t/gemini.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/antigravity.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/vscode.svg" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/chatgpt-codex-shared-limit">
          <div className="l">
            <h3>
              ChatGPT and Codex
              <br />
              <span>now share one limit.</span>
            </h3>
            <p>{limitDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/ai-tools-pyramid/logos/t/chatgpt.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/codex.png" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/github.svg" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/chatgpt-can-use-your-mac">
          <div className="l">
            <h3>
              ChatGPT can now
              <br />
              <span>use your Mac.</span>
            </h3>
            <p>{macDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/ai-tools-pyramid/logos/t/chatgpt.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/codex.png" alt="" /></div>
            <div><img src="/guides/chatgpt-can-use-your-mac/skydive.png" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/what-people-built">
          <div className="l">
            <h3>
              What people built
              <br />
              <span>with GPT-6.3 Astra.</span>
            </h3>
            <p>{builtDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/ai-tools-pyramid/logos/t/chatgpt.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/github.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/copilot.svg" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/how-agents-skip-reasoning">
          <div className="l">
            <h3>
              How agents skip
              <br />
              <span>reasoning twice.</span>
            </h3>
            <p>{skipDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/how-rag-answers/logos/arxiv.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/github.svg" alt="" /></div>
            <div><img src="/guides/how-rag-answers/logos/python.svg" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/how-ai-agents-plan">
          <div className="l">
            <h3>
              How AI agents plan
              <br />
              <span>and check their work.</span>
            </h3>
            <p>{agentsDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/what-people-told-ai/logos/anthropic.svg" alt="" /></div>
            <div><img src="/guides/how-rag-answers/logos/arxiv.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/chatgpt.svg" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/three-ais-same-prompt">
          <div className="l">
            <h3>
              Which AI built
              <br />
              <span>the better website.</span>
            </h3>
            <p>{samePromptDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/ai-tools-pyramid/logos/t/claude.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/chatgpt.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/gemini.svg" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/how-rag-answers">
          <div className="l">
            <h3>
              How RAG answers
              <br />
              <span>from your documents.</span>
            </h3>
            <p>{ragDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/how-rag-answers/logos/huggingface.svg" alt="" /></div>
            <div><img src="/guides/how-rag-answers/logos/python.svg" alt="" /></div>
            <div><img src="/guides/how-rag-answers/logos/postgresql.svg" alt="" /></div>
            <div><img src="/guides/how-rag-answers/logos/arxiv.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/github.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/vscode.svg" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/what-people-told-ai">
          <div className="l">
            <h3>
              What half a million people
              <br />
              <span>told AI.</span>
            </h3>
            <p>{peopleDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/what-people-told-ai/logos/anthropic.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/claude.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/duckdb.svg" alt="" /></div>
            <div><img src="/guides/what-people-told-ai/logos/python.svg" alt="" /></div>
            <div><img src="/guides/what-people-told-ai/logos/parquet.svg" alt="" /></div>
            <div><img src="/guides/what-people-told-ai/logos/creativecommons.svg" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/ai-tools-pyramid">
          <div className="l">
            <h3>
              Which AI tools
              <br />
              <span>are worth paying for.</span>
            </h3>
            <p>One plan, about $20 a month, covers Claude, ChatGPT, or Gemini and a coding agent. Hosting, databases, and app builders still have free tiers.</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/ai-tools-pyramid/logos/t/claude.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/chatgpt.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/gemini.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/cursor.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/supabase.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/vercel.png" alt="" /></div>
          </div>
        </Link>
        <Link className="pack" href="/guides/gpt-6-3-astra">
          <div className="l">
            <h3>
              GPT-6.3 Astra
              <br />
              <span>can watch and listen.</span>
            </h3>
            <p>{astraDescription}</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <div><img src="/guides/ai-tools-pyramid/logos/t/chatgpt.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/claude.svg" alt="" /></div>
            <div><img src="/guides/ai-tools-pyramid/logos/t/gemini.svg" alt="" /></div>
          </div>
        </Link>
        </div>
      </section>

      <section className="sec">
        <div className="sh">
          <h2>Prompt packs</h2>
          {packs.length > 1 && <Link className="more" href="/prompts">All packs →</Link>}
        </div>
        {latestPack && <PackCard pack={latestPack} isNew />}
      </section>

      {featured.length > 0 && (
        <section className="sec">
          <div className="sh">
            <h2>Skills</h2>
            <Link className="more tap" href="/skills">All skills →</Link>
          </div>
          <div className="sks feat">
            {featured.map((s) => (
              <SkillCard key={s.id} skill={s} />
            ))}
          </div>
        </section>
      )}

      <RuntimeSchool />
      <Cs329aStudy />

      {first && (
        <section className="sec">
          <div className="sh">
            <h2>Latest videos</h2>
          </div>
          <div className="vids">
            <VideoCard id={first.id} title={first.title} meta={shortDate(first.published)} big />
            {rest.length > 0 && (
              <div className="side">
                {rest.map((v) => (
                  <VideoCard key={v.id} id={v.id} title={v.title} meta={shortDate(v.published)} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="sec">
          <div className="sh">
            <h2>Latest writing</h2>
          </div>
          <div className="arts">
            {articles.map((a) => (
              <a key={a.url} className="art" href={a.url} target="_blank" rel="noopener noreferrer">
                <span className="m">
                  <span className="badge">{a.source}</span>
                  {shortDate(a.published)}
                </span>
                <b>{a.title}</b>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="sec">
        <div className="sh">
          <h2>Follow along</h2>
        </div>
        <FollowGrid />
      </section>
    </>
  );
}
