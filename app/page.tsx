import type { Metadata } from "next";
import Link from "next/link";
import PackCard from "@/components/PackCard";
import VideoCard from "@/components/VideoCard";
import FollowGrid from "@/components/FollowGrid";
import SkillCard from "@/components/SkillCard";
import RuntimeSchool from "@/components/RuntimeSchool";
import { packs } from "@/content/packs";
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
            <div><img src="/guides/ai-tools-pyramid/logos/t/vercel.svg" alt="" /></div>
          </div>
        </Link>
        <Link className="pack shot" href="/guides/gpt-6-3-astra">
          <div className="l">
            <h3>
              GPT-6.3 Astra
              <br />
              <span>can watch and listen.</span>
            </h3>
            <p>One request can also keep working for hours. How it compares with Claude and Gemini, and what you pay to use it.</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <img src="/guides/gpt-6-3-astra/img/hero.jpg" alt="" />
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
